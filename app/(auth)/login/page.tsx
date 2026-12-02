import LoginForm from '@/app/_components/LoginForm'
import Link from 'next/link'

function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-gray-50 px-4 py-12">
      <main className="w-full max-w-md">
        <LoginForm />

        <p className="mt-6 text-center text-sm text-gray-600">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
          >
            Sign up
          </Link>
        </p>
      </main>
    </div>
  )
}

export default LoginPage