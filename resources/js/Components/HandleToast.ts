import toast from "react-hot-toast";
import { useEffect } from "react";

const handleError = (error: Record<string, unknown> | ArrayLike<unknown>) => {
    const errorMessages: string[] = Object.values(error).flat().filter((msg): msg is string => true);
    errorMessages.forEach((message) => {
        toast.error(message);
    });
}

const useFlashMessage = (flash: any) => {
    useEffect(() => {
        if (flash?.message?.success) {
            toast.success(flash?.message?.success);
        }
        if (flash?.message?.error) {            
            toast.error(flash?.message?.error);
        }
    }, [flash]);
};

export { handleError, useFlashMessage };