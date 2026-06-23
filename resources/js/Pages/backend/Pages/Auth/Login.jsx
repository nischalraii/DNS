import React from "react";
import { Button, Card, Form } from "react-bootstrap";
import { router, useForm, usePage } from "@inertiajs/react";
import InputError from "../../Components/InputError";
import { handleError, useFlashMessage } from "@/Components/HandleToast";
import { Toaster } from "react-hot-toast";

export default function Signin() {

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const flash = usePage().props.flash

    useFlashMessage(flash);

    const submit = (e) => {
        e.preventDefault();

        router.post(route('admin.login'), data, {
            onFinish: () => reset('password'),
            onError: (error) => {
                handleError(error)
            }
        });
    };

    return (
        <>
            <div className="page-sign">
                <Card className="card-sign">
                    <Card.Header>
                        <div className="header-logo mb-4">D&S Clothing</div>
                        <Card.Title>Sign In</Card.Title>
                        <Card.Text>Welcome back! Please signin to continue.</Card.Text>
                    </Card.Header>
                    <Card.Body>
                        <Form onSubmit={submit}>
                            <div className="mb-4">
                                <Form.Label >Email address</Form.Label>
                                <Form.Control type="email" placeholder="Enter your email address" id="email"
                                    name="email"
                                    value={data.email} onChange={(e) => setData('email', e.target.value)} />
                                <InputError message={errors.email} className=" text-danger" />
                            </div>
                            <div className="mb-4">
                                {/* <Link href="">Forgot password?</Link> */}
                                <Form.Label className="d-flex justify-content-between">Password </Form.Label>
                                <Form.Control type="password" placeholder="Enter your password" id="password" name="password"
                                    value={data.password} onChange={(e) => setData('password', e.target.value)} />
                                <InputError message={errors.password} className="text-danger" />
                            </div>
                            <Button type="submit" variant="primary" disabled={processing} className="btn-sign">Sign In</Button>

                        </Form>
                    </Card.Body>

                </Card>
            </div>
            <Toaster position="top-right" reverseOrder={false} />
        </>
    )
}