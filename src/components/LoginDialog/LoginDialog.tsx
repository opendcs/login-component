/*
* Where Applicable, Copyright 2025 OpenDCS Consortium and/or its contributors
*
* Licensed under the Apache License, Version 2.0 (the "License"); you may not
* use this file except in compliance with the License. You may obtain a copy
* of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS, WITHOUT
* WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the
* License for the specific language governing permissions and limitations
* under the License.
*/

import { lazy, Suspense, type FC } from 'react';
import type { LoginDialogProps } from './LoginDialog.types';
import React from 'react';
import type { LoginOptionProps } from './options/loginoption.types';


export const LoginOption: React.FC<LoginOptionProps> = ({ type, ...props}) => {
    const Component = lazy(() => import(`./options/${type}.tsx`));
    // TODO Proper error handling;
    return (
        <Suspense fallback={<div>Loading component...</div>}>
            <Component {...props} />
        </Suspense>
    );
}
 //{React.createElement(Component, { ...props})}
const LoginDialog: FC<LoginDialogProps> = ({ schemes }) => {
    return (
    <div id="LoginDialog">
        {schemes.map((scheme, idx) => (
                 <button key={idx}>{scheme.display.toString()}</button>
        ))}
        <hr/>
        <LoginOption type="Button" scheme = {{type: 'Button', display:'Local Button'}}/>
        <LoginOption type="Form" scheme = {{type: 'Button', display:'Local Form'}}/>
    </div>
    );
};

export default LoginDialog;
