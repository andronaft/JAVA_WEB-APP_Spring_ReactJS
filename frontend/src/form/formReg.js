import React from "react";
import LinkBtn from '../components/LinkBtn';

const FormReg = props => (
<div className="panel">
        <form onSubmit={props.startReg}>
                <div className="mb-3">
                        <input type="text" className="form-control" required name="login" placeholder="Login" maxLength="100"></input>
                </div>
                <div className="mb-3">
                        <input type="password" className="form-control" required name="password" placeholder="password" maxLength="72"></input>
                </div>
                <div className="mb-3">
                        <input type="text" className="form-control" required name="firstName" placeholder="First Name" maxLength="100"></input>
                </div>
                <div className="mb-3">
                        <input type="text" className="form-control"  required name="lastName" placeholder="Last Name" maxLength="100"></input>
                </div>
                <div className="mb-3">
                        <input type="date" className="form-control" required name="birthday" placeholder="Date of birth"></input>
                </div>
                <button  className="btn btn-primary">Sign up</button>
                <div className="forget"><LinkBtn to="/authorization" label={'Already have account?'} /></div>
        </form>
</div>
)

export default FormReg;
