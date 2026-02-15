'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center px-6 bg-[#FEF8E8]">
            <div className="max-w-md w-full text-center">
                <div className="mb-8">
                    <h1 className="text-9xl font-bold text-accent mb-4">404</h1>
                    <h2 className="text-3xl font-semibold text-foreground mb-4">
                        Page Not Found
                    </h2>
                    <p className="text-lg text-muted-foreground mb-8">
                        Sorry, the page you're looking for doesn't exist or has been moved.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/">
                        <Button
                            size="lg"
                            className="bg-accent hover:bg-accent/90 text-white rounded-full w-full sm:w-auto"
                        >
                            <Home className="mr-2 w-5 h-5" />
                            Go Home
                        </Button>
                    </Link>
                    <Button
                        onClick={() => window.history.back()}
                        size="lg"
                        variant="outline"
                        className="rounded-full w-full sm:w-auto"
                    >
                        <ArrowLeft className="mr-2 w-5 h-5" />
                        Go Back
                    </Button>
                </div>
            </div>
        </div>
    )
}
