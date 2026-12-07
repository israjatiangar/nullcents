import { useState, type Dispatch, type SetStateAction } from "react";
import { haptics } from "../utilities/haptics";

export type typAccountState = "signUp" | "logIn";
type typSetAccState = Dispatch<SetStateAction<typAccountState>>;

// #region AccountHandlerPopup
export default function AccountHandlerPopup({ id }: { id: string }) {
  const [accState, setAccState] = useState<typAccountState>("signUp");
  return (
    <dialog
      id={id}
      className="modal modal-bottom sm:modal-middle"
      popover="auto"
    >
      <div className="modal-box">
        <header className="mb-4">
          <h3 className="text-lg font-bold">
            {accState === "signUp" ? `Sign Up` : `Login`}
          </h3>
        </header>
        <div>
          {accState === "signUp" ? (
            <SignUpForm setAccState={setAccState} />
          ) : (
            <LoginForm setAccState={setAccState} />
          )}
        </div>
        <footer className="modal-action flex *:flex-1">
          <button
            className="btn btn-primary"
            /*@ts-ignore*/
            command="hide-popover"
            commandfor={id}
            onClick={() => haptics.heavyTap()}
          >
            {accState === "signUp" ? "Sign Up" : "Login"}
          </button>
          <button
            className="btn btn-soft"
            /*@ts-ignore*/
            command="hide-popover"
            commandfor={id}
            onClick={() => haptics.heavyTap()}
          >
            Close
          </button>
        </footer>
      </div>
    </dialog>
  );
}
// #endregion

// #region LoginForm
function LoginForm({ setAccState }: { setAccState: typSetAccState }) {
  return (
    <form className="flex flex-col gap-6">
      <fieldset className="fieldset">
        <label className="label" htmlFor="username">
          User Name :
        </label>
        <input
          type="text"
          id="username"
          className="input w-full"
          placeholder="username"
        />
      </fieldset>
      <fieldset className="fieldset">
        <label className="label" htmlFor="password">
          Password :
        </label>
        <input
          type="password"
          id="password"
          className="input w-full"
          placeholder="password"
        />
      </fieldset>
      <p>
        Already have a Account?
        <button
          type="button"
          className="btn btn-link"
          onClick={() => setAccState("signUp")}
        >
          Login
        </button>
      </p>
      <label className="label">
        <input type="checkbox" defaultChecked className="checkbox" />
        Remember me
      </label>
    </form>
  );
}
// #endregion

// #region SignUpForm
function SignUpForm({ setAccState }: { setAccState: typSetAccState }) {
  return (
    <form className="flex flex-col gap-6">
      <fieldset className="fieldset">
        <label className="label" htmlFor="username">
          User Name :
        </label>
        <input
          type="text"
          id="username"
          className="input w-full"
          placeholder="username"
        />
      </fieldset>
      <fieldset className="fieldset">
        <label className="label" htmlFor="email">
          Email :
        </label>
        <input
          type="email"
          id="email"
          className="input w-full"
          placeholder="example@email.com"
        />
      </fieldset>
      <fieldset className="fieldset">
        <label className="label" htmlFor="password">
          Password :
        </label>
        <input
          type="password"
          id="password"
          className="input w-full"
          placeholder="password"
        />
      </fieldset>
      <p>
        Don't have an Account?
        <button
          type="button"
          className="btn btn-link"
          onClick={() => setAccState("logIn")}
        >
          Sign Up
        </button>
      </p>
      <label className="label">
        <input type="checkbox" defaultChecked className="checkbox" />
        Remember me
      </label>
    </form>
  );
}
// #endregion
