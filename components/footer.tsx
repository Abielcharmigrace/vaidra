export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-6 w-6 rounded-md bg-primary" aria-hidden="true" />
            <span className="font-semibold">Vaidra</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Built for saving lives. Instant first-aid guidance and emergency response.
          </p>
        </div>
        <div>
          <h3 className="font-medium mb-2">Company</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <a className="hover:underline" href="#features">
                Features
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#market">
                Market
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#pricing">
                Pricing
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#team">
                Team
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-medium mb-2">Legal</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <a className="hover:underline" href="#">
                Privacy
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#">
                Terms
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-4 text-sm text-muted-foreground flex items-center justify-between">
          <span>© {new Date().getFullYear()} Vaidra</span>
          <span>“Built for saving lives.”</span>
        </div>
      </div>
    </footer>
  )
}
