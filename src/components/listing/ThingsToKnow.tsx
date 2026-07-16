import { memo } from 'react'

interface ThingsToKnowProps {
  houseRules: string[]
  safety: string[]
  cancellationPolicy: string[]
}

const ThingsToKnow = memo(function ThingsToKnow({
  houseRules,
  safety,
  cancellationPolicy,
}: ThingsToKnowProps) {
  return (
    <section aria-labelledby="things-to-know-title">
      {/* Header */}
      <h2
        id="things-to-know-title"
        className="text-title-h2 font-semibold text-neutral-900 mb-6 tracking-tight"
      >
        Things to know
      </h2>

      {/* 3-Column layout grid on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-detail-sm text-neutral-900 font-normal">
        {/* Column 1: House Rules */}
        <div className="space-y-4">
          <h3 className="text-title-h3 font-semibold text-neutral-900">
            House rules
          </h3>
          <ul className="space-y-3">
            {houseRules.map((rule, idx) => (
              <li key={idx} className="text-neutral-800 font-normal leading-relaxed">
                {rule}
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="underline font-semibold text-neutral-900 flex items-center hover:text-black mt-2 cursor-pointer"
          >
            Show more
          </button>
        </div>

        {/* Column 2: Safety & Property */}
        <div className="space-y-4">
          <h3 className="text-title-h3 font-semibold text-neutral-900">
            Safety & property
          </h3>
          <ul className="space-y-3">
            {safety.map((item, idx) => (
              <li key={idx} className="text-neutral-800 font-normal leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="underline font-semibold text-neutral-900 flex items-center hover:text-black mt-2 cursor-pointer"
          >
            Show more
          </button>
        </div>

        {/* Column 3: Cancellation Policy */}
        <div className="space-y-4">
          <h3 className="text-title-h3 font-semibold text-neutral-900">
            Cancellation policy
          </h3>
          <ul className="space-y-3">
            {cancellationPolicy.map((policy, idx) => (
              <li key={idx} className="text-neutral-800 font-normal leading-relaxed">
                {policy}
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="underline font-semibold text-neutral-900 flex items-center hover:text-black mt-2 cursor-pointer"
          >
            Show more
          </button>
        </div>
      </div>
    </section>
  )
})

export default ThingsToKnow
