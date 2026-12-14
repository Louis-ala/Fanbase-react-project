function Loader() {
  return (
    <div role="status" aria-live="polite" className="py-10 font-bold text-paper">
      Chargement...
      <span
        aria-hidden="true"
        className="mt-3 block h-1.5 w-48 bg-mustard animate-[chargement_1.4s_var(--ease-pull)_infinite]"
      />
    </div>
  )
}

export default Loader
