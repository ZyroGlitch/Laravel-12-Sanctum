import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link } from '@inertiajs/react';
import { useState } from 'react';

export default function Register() {
    interface FormErrors {
        name?: string;
        email?: string;
        password?: string;
        password_confirmation?: string;
    }

    const [errors, setErrors] = useState<Partial<FormErrors>>({});

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    async function handleRegister(e: { preventDefault: () => void }) {
        e.preventDefault();

        const result = await fetch('sanctum/register', {
            method: 'post',
            body: JSON.stringify(formData),
        });

        const data = await result.json();

        data.errors ? setErrors(data.errors) : console.log(data);
    }

    return (
        <div className="container mx-auto flex h-screen items-center justify-center">
            <form onSubmit={handleRegister}>
                <Card className="w-[500px]">
                    <CardHeader className="text-center">
                        <CardTitle>Register</CardTitle>
                        <CardDescription>Create New Account Now!</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="mb-4">
                            <Label htmlFor="name" className="mb-8">
                                Name
                            </Label>
                            <Input
                                type="text"
                                id="name"
                                placeholder="e.g John Ford"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />

                            {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                        </div>
                        <div className="mb-4">
                            <Label htmlFor="email" className="mb-8">
                                Email
                            </Label>
                            <Input
                                type="email"
                                id="email"
                                placeholder="e.g john@gmail.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div className="mb-4">
                            <Label htmlFor="password" className="mb-8">
                                Password
                            </Label>
                            <Input
                                type="password"
                                id="password"
                                placeholder="e.g john123"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                        <div className="mb-4">
                            <Label htmlFor="confirm" className="mb-8">
                                Confirm Password
                            </Label>
                            <Input
                                type="password"
                                id="confirm"
                                placeholder="e.g john123"
                                value={formData.password_confirmation}
                                onChange={(e) => setFormData({ ...formData, password_confirmation: e.target.value })}
                            />
                        </div>
                    </CardContent>
                    <CardFooter className="flex-col space-y-4">
                        <Button className="w-full">Create Account</Button>

                        <Link href="/" className="hover:text-cyan-100">
                            You have account already?
                        </Link>
                    </CardFooter>
                </Card>
            </form>
        </div>
    );
}
