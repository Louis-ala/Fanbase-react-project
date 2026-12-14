type ErrorMessageProps = {
  message: string
}

function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div role="alert" className="planche mb-6 max-w-xl border-kaki-deep p-5">
      <strong className="font-display text-lg text-kaki-deep">Une erreur est survenue</strong>
      <p className="mt-1 mb-0">{message}</p>
    </div>
  )
}

export default ErrorMessage
