"use client"
import { signUp } from "@/services/auth.services";
import { useActionState } from "react";

export default function SignUpForm() {

  const [ state, formAction, isPending ] = useActionState( 
    signUp,
    undefined
  )
  return (
    <div className="flex flex-col">
      <form action={formAction} className="flex flex-col" >
        <label htmlFor="firstName">First Name: </label>
        <p>{ state?.fieldError?.firstName && state.fieldError.firstName[0] }</p>
        <input disabled={ isPending } type="text" name="firstName" />

        <label htmlFor="lastName">Last Name: </label>
        <p>{ state?.fieldError?.lastName && state.fieldError.lastName[0] }</p>
        <input disabled={ isPending } type="text" name="lastName" />

        <label htmlFor="mobile">Mobile: </label>
        <p>{ state?.fieldError?.mobile && state.fieldError.mobile[0] }</p>
        <input disabled={ isPending } name="mobile" type="text" />

        <input disabled={ isPending } type="submit" value="Submit" />
      </form>
      <p>{ state?.message }</p>
    </div>
  );
}
