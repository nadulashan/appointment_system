"use server"
import parsePhoneNumberFromString from "libphonenumber-js";
import { success, z } from "zod"; 

function createResponse( 
    success: boolean, 
    message: string, 
    fieldError?:any){
    return { success, message, fieldError }
}

export async function signUp( prevState: unknown, formData: FormData ) {
    const signUpDataSchema = z.object({
        firstName: z.string()
            .trim()
            .min(1, "First name is required.")
            .max(50, "First name too long."),
        lastName: z.string()
            .trim()
            .min(1, "Last name is required.").
            max(50, "Last name too long."),  
        mobile: z.string().refine( val => {
            const numberObj = parsePhoneNumberFromString( val, "LK")
            return numberObj?.isValid()
        }, "Mobile number is invalid.")
    })

    const data = signUpDataSchema.safeParse({
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        mobile: formData.get('mobile'),
    })

    if ( !data.success ){
        console.log(z.flattenError(data.error))
        return createResponse( 
            false, 
            "Account Creation Failed", 
            z.flattenError(data.error).fieldErrors
        )
    }
    
    const firstName = data.data.firstName.trim()
    const lastName = data.data.lastName.trim()
    const mobile = data.data.mobile.trim()

    return createResponse(
        true, 
        "Account Created"
    )
}