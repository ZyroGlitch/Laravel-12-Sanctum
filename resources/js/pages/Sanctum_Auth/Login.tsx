import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link } from '@inertiajs/react';

export default function Login() {
    return (
        <div className="container mx-auto flex h-screen items-center justify-center">
            <Card className="w-[500px]">
                <CardHeader className="text-center">
                    <CardTitle>LOGIN</CardTitle>
                    <CardDescription>Welcome Back User!</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="mb-4">
                        <Label htmlFor="email" className="mb-8">
                            Email
                        </Label>
                        <Input type="email" id="email" placeholder="e.g john@gmail.com" />
                    </div>
                    <div className="mb-4">
                        <Label htmlFor="password" className="mb-8">
                            Password
                        </Label>
                        <Input type="password" id="password" placeholder="e.g john123" />
                    </div>
                </CardContent>
                <CardFooter className="flex-col space-y-4">
                    <Button className="w-full">Login</Button>

                    <Link href="/sanctum/register" className="hover:text-cyan-100">
                        Don't have account yet?
                    </Link>
                </CardFooter>
            </Card>
        </div>
    );
}
