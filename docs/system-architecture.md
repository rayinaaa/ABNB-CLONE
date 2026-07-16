# Airbnb Scale System Architecture Specification

This document details the production-grade system architecture for a global accommodation platform at Airbnb scale. It outlines the end-to-end data flow, system boundaries, caching layers, data replication models, and background processing systems.

---

## 1. System Architecture Diagram

```mermaid
graph TD
    %% Client & Edge Layer
    subgraph Client_Edge ["Edge & CDN Tier"]
        Users["Global Clients (Web / iOS / Android)"]
        DNS["Anycast DNS (Cloudflare Route 53)"]
        CDN["Cloudflare CDN (Edge Cache & WAF)"]
        ALB["Application Load Balancer (AWS ALB)"]
    end

    %% Gateway Layer
    subgraph Gateway_Tier ["API Gateway Tier (Kong / Envoy)"]
        GW["API Gateway"]
        Auth["Auth Service (OAuth2 / JWT / IAM)"]
        Rate["Rate Limiter (Token Bucket / Redis)"]
    end

    %% Microservices Tier
    subgraph Services_Tier ["Microservices Tier (Kubernetes EKS Clusters)"]
        Listings["Listings Service (Go / gRPC)"]
        Search["Search Service (Java / Spring)"]
        Booking["Booking & Reservation Service (Go / Saga)"]
        Payments["Payments Service (PCI-DSS Compliant)"]
        Reviews["Reviews & Rating Service (Node.js)"]
        Notify["Notification Service (WebSockets / Push)"]
        ImgProc["Image Processing Pipeline (Python)"]
    end

    %% Event Bus & Messaging
    subgraph Messaging_Tier ["Event Mesh & Cache Tier"]
        Kafka[["Apache Kafka Event Stream"]]
        RedisCache[("Redis Cluster (Session & Read Cache)")]
    end

    %% Storage Tier
    subgraph Storage_Tier ["State & Database Tier"]
        ES[("ElasticSearch (Geo-Spatial Index)")]
        S3[("AWS S3 Object Storage (Media Assets)")]
        
        subgraph Postgres_Cluster ["Relational Database Cluster"]
            PG_Master[("PostgreSQL Master (Writes)")]
            PG_Replica[("PostgreSQL Replicas (Reads)")]
        end
    end

    %% Analytics & Observability
    subgraph Analytics_Monitor ["Analytics & Observability"]
        Flink[["Apache Flink (Real-time Analytics)"]]
        Spark[["Apache Spark (Batch Analytics)"]]
        PromGraf["Prometheus & Grafana Metrics"]
        ELK["ELK Log Stack"]
    end

    %% CI/CD & Infrastructure
    subgraph CICD_Tier ["CI/CD GitOps Tier"]
        Git[["GitHub Repository"]]
        Actions[["GitHub Actions / ArgoCD"]]
        ECR[["Amazon ECR (Docker Registry)"]]
    end

    %% Client and Edge connections
    Users -->|HTTPS/TLS| DNS
    DNS --> CDN
    CDN -->|Load Balancing| ALB
    ALB --> GW

    %% Gateway Routing & Security checks
    GW <--> Auth
    GW <--> Rate
    GW --> Listings
    GW --> Search
    GW --> Booking
    GW --> Payments
    GW --> Reviews
    GW --> Notify

    %% Listings flow
    Listings -->|Cache Lookups| RedisCache
    Listings -->|Write| PG_Master
    Listings -->|Media Uploads| S3
    PG_Master -->|Async Replication| PG_Replica
    PG_Replica --> Listings

    %% Search flow
    Search -->|Query Geo-Radius| ES

    %% Booking Reservation Flow
    Booking -->|Distributed Lock| RedisCache
    Booking -->|Write transaction| PG_Master
    Booking -->|Emit Event| Kafka

    %% Payments Flow
    Payments -->|PCI Vault| PG_Master
    Payments -->|Stripe/Adyen API| ExternalGateway["Third-Party payment gateway"]

    %% Image Pipeline flow
    S3 -->|S3 Object Created Trigger| Kafka
    Kafka --> ImgProc
    ImgProc -->|Optimize & Scale| S3
    S3 -->|Edge Delivery| CDN

    %% Event Broker Pub/Sub sync
    Listings -->|Change Data Capture / Debezium| Kafka
    Kafka -->|Sync Index| ES
    Kafka -->|Consume Events| Notify
    Kafka -->|Stream Clickstream| Flink
    Flink -->|Write Analytics| Spark

    %% Observability hookups
    Services_Tier -.->|Scrape Metrics| PromGraf
    Services_Tier -.->|Stream Logs| ELK

    %% GitOps Deploy Pipeline
    Git --> Actions
    Actions -->|Build & Push Image| ECR
    Actions -->|Deploy Manifests| Services_Tier
```

---

## 2. Core Components Specification

### 2.1 Edge & Gateway Tier
- **Cloudflare CDN**: Implements Global Anycast Routing, DDoS protection (WAF), and HTTP/3 support. Caches static assets, image components, and SSR landing pages at Edge POPs to minimize TTFB (Time to First Byte).
- **Envoy/Kong API Gateway**:
  - Handles routing, TLS termination, SSL offloading, and CORS validations.
  - Integrates with the **Auth Service** to decode JWT tokens at the boundary, avoiding duplicate auth validations inside the microservice network.
  - Utilizes **Redis** to execute rate limiting (token bucket algorithm) to protect backends from client bursts.

### 2.2 Microservices Layer
- **Listings Service**:
  - Exposes metadata endpoints (villa details, coordinates, ratings) via highly performant gRPC APIs.
  - Employs Redis cache clusters for high-frequency reads of popular listing summaries.
- **Search Service**:
  - Leverages ElasticSearch for geo-spatial radial queries (e.g., finding villas within 50 miles of search coordinates).
  - Keeps query schemas separated from PostgreSQL database writes (CQRS pattern) to ensure search queries complete in `<50ms`.
- **Booking Service**:
  - Implements reservation workflows using the Saga pattern to handle distributed transactions (booking dates, payment steps).
  - Restricts double-booking via Redis distributed locking keys (`Redlock` algorithm) during reservation initialization.
- **Image Processing Pipeline**:
  - Listening to S3 creation events via Kafka.
  - Converts raw listing uploads into WebP formats, scales sizes for gallery mosaic blocks vs. mobile grids, and updates CDN caching headers.

### 2.3 State and Database Layer
- **PostgreSQL Master-Replica Set**:
  - Single Master instance handles ACID transactions (bookings, payments).
  - Multiple read-replicas scale out heavy listing read queries.
- **Apache Kafka Event Mesh**:
  - Orchestrates asynchronous inter-service communications.
  - Synchronizes write events from PostgreSQL (using Debezium CDC) into ElasticSearch, updates notification queues, and pushes telemetry events to analytics engines.

---

## 3. Distributed Resilience and Failover

- **Global High Availability (Active-Active)**: Databases are replicated across regions with multi-region active routing. If one AWS availability zone goes down, traffic fails over instantly via Cloudflare.
- **Circuit Breaking & Fallbacks**: API gateway routes are wrapped inside resilience parameters. If the review service experiences slow responses, the gateway falls back to displaying cached listing details rather than timing out the entire viewport grid.
