type ErrorMessageProps = {
  message: string
}

function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div role="alert">
      <strong>Une erreur est survenue</strong>
      <p>{message}</p>
    </div>
  )
}

export default ErrorMessage
