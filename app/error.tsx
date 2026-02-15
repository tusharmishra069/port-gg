'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        console.error(error)
    }, [error])

    return (
        <div className="min-h-screen flex items-center justify-center px-6 bg-[#FEF8E8]">
            <div className="max-w-md w-full text-center">
                <div className="mb-8">
                    <h1 className="text-6xl font-bold text-foreground mb-4">Oops!</h1>
                    <h2 className="text-2xl font-semibold text-foreground mb-4">
                        Something went wrong
                    </h2>
                    <p className="text-muted-foreground mb-8">
                        We encountered an unexpected error. Don't worry, we're on it!
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                        onClick={reset}
                        size="lg"
                        className="bg-accent hover:bg-accent/90 text-white rounded-full"
                    >
                        Try again
                    </Button>
                    <Button
                        onClick={() => (window.location.href = '/')}
                        size="lg"
                        variant="outline"
                        className="rounded-full"
                    >
                        Go home
                    </Button>
                </div>

                {process.env.NODE_ENV === 'development' && error.digest && (
                    <p className="mt-8 text-sm text-muted-foreground">
                        Error ID: {error.digest}
                    </p>
                )}
            </div>
        </div>
    )
}
