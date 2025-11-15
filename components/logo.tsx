export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M16 2C16 2 12 8 12 14C12 18.4183 13.7909 22 16 22C18.2091 22 20 18.4183 20 14C20 8 16 2 16 2Z"
          fill="currentColor"
          className="text-primary"
        />
        <circle cx="16" cy="26" r="2" fill="currentColor" className="text-primary" />
        <path d="M14 22L12 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-primary" />
        <path d="M18 22L20 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-primary" />
      </svg>
      <span className="font-heading text-xl font-semibold text-foreground">MilletConnect</span>
    </div>
  )
}
