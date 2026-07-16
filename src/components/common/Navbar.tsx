import { Search, Globe, Menu, User } from 'lucide-react'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full h-20 border-b border-neutral-100 bg-white" role="banner">
      <div className="container-airbnb flex h-20 items-center justify-between">
        {/* Brand Logo - Styled text representing brand design */}
        <a
          href="#"
          className="flex items-center gap-2 text-brand"
          id="navbar-logo"
          aria-label="Airbnb Home"
        >
          <svg
            className="h-8 w-auto fill-current"
            viewBox="0 0 32 32"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533.981c.195.374.385.767.57 1.177l.115.263c2.016 4.606 4.388 10.02 5.566 12.753.518 1.202.83 2.213.937 3.031.162 1.24-.046 2.455-.615 3.512-.524.974-1.328 1.745-2.296 2.197-1.127.525-2.441.603-3.692.22l-.442-.143c-1.365-.487-3.08-1.579-4.887-3.23l-.117-.11c-.55-.515-1.077-1.047-1.577-1.588l-.206-.226c-.5-.541-1.027-1.073-1.577-1.588l-.117-.11c-1.807-1.651-3.522-2.743-4.887-3.23l-.442-.143c-1.251-.383-2.565-.305-3.692.22-.968.452-1.772 1.223-2.296 2.197-.569 1.057-.777 2.272-.615 3.512.107.818.419 1.829.937 3.031 1.178 2.733 3.55 8.147 5.566 12.753l.115.263c.185.41.375.803.57 1.177l.533.981C12.537 1.963 13.992 1 16 1zm0 2c-1.323 0-2.261.644-3.197 2.308l-.517.949c-.19.363-.377.747-.56 1.149C9.728 11.996 7.37 17.38 6.2 20.1c-.482 1.118-.755 2.016-.84 2.664-.105.807.03 1.597.4 2.285.34.63.86 1.131 1.487 1.423.77.359 1.666.41 2.502.155.992-.303 2.47-1.282 4.14-2.825l.135-.126c.55-.514 1.096-1.066 1.629-1.644.204-.222.404-.447.6-.673l.156-.179c.196.226.396.451.6.673.533.578 1.079 1.13 1.629 1.644l.135.126c1.67 1.543 3.148 2.522 4.14 2.825.836.255 1.732.204 2.502-.155.627-.292 1.147-.793 1.487-1.423.37-.688.505-1.478.4-2.285-.085-.648-.358-1.546-.84-2.664-1.17-2.72-3.528-8.104-5.526-12.693l-.116-.264c-.183-.402-.37-.786-.56-1.149l-.517-.949C18.261 3.644 17.323 3 16 3zm0 9c1.9 0 3.44 1.54 3.44 3.44 0 1.258-.673 2.36-1.68 2.969l-.17.094c-.452.23-1.012.377-1.59.377-1.9 0-3.44-1.54-3.44-3.44 0-1.9 1.54-3.44 3.44-3.44zm0 2c-.795 0-1.44.645-1.44 1.44 0 .795.645 1.44 1.44 1.44.795 0 1.44-.645 1.44-1.44 0-.795-.645-1.44-1.44-1.44z" />
          </svg>
          <span className="hidden text-xl font-bold tracking-tight lg:block">
            airbnb
          </span>
        </a>

        {/* Central Search Widget */}
        <div className="flex h-12 items-center rounded-full border border-neutral-200 bg-white pl-6 pr-2 shadow-[var(--shadow-airbnb-search)] hover:shadow-[var(--shadow-airbnb-hover)] transition-shadow duration-150 ease-in-out cursor-pointer">
          <button
            type="button"
            className="text-sm font-semibold text-neutral-900 pr-4 cursor-pointer focus-visible:ring-2 focus-visible:ring-neutral-900 rounded-md focus-visible:outline-none"
          >
            Anywhere
          </button>
          <span className="h-6 w-px bg-neutral-200" />
          <button
            type="button"
            className="text-sm font-semibold text-neutral-900 px-4 cursor-pointer focus-visible:ring-2 focus-visible:ring-neutral-900 rounded-md focus-visible:outline-none"
          >
            Any week
          </button>
          <span className="h-6 w-px bg-neutral-200" />
          <button
            type="button"
            className="text-sm text-neutral-500 pl-4 pr-3 cursor-pointer font-normal focus-visible:ring-2 focus-visible:ring-neutral-900 rounded-md focus-visible:outline-none"
          >
            Add guests
          </button>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white shrink-0">
            <Search className="h-4 w-4 stroke-[3]" />
          </div>
        </div>

        {/* User Actions Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-full px-4 py-2 text-sm font-semibold text-neutral-900 hover:bg-neutral-50 transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-950 focus-visible:outline-offset-2"
          >
            Airbnb your home
          </button>
          <button
            type="button"
            className="rounded-full p-2.5 text-neutral-900 hover:bg-neutral-50 transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-950 focus-visible:outline-offset-2"
            aria-label="Choose a language and currency"
          >
            <Globe className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="flex h-12 items-center gap-3 rounded-full border border-neutral-200 bg-white pl-3.5 pr-1.5 hover:shadow-[var(--shadow-airbnb-hover)] transition-shadow duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-950 focus-visible:outline-offset-2"
            aria-label="User actions menu"
          >
            <Menu className="h-4 w-4 text-neutral-800" />
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-500 text-white shrink-0">
              <User className="h-5 w-5 fill-current text-white" />
            </div>
          </button>
        </div>
      </div>
    </header>
  )
}
