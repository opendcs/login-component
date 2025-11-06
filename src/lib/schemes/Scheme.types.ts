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

export interface Scheme {
    type: string,
    display: URL | string,
    link: URL,
    inputs?: object;
    // handlers?
};


export async function fromOpenApiUrl(url: URL) : Promise<Array<Scheme>> {
    const schemes: Array<Scheme> = Array.of();
    const res = await fetch(url);
    if (res.ok)
    {
        const data = await res.json();
        const apiSchemes = data.components.securitySchemes;
        for (const scheme in apiSchemes)
        {
            schemes.push({
                type: 'Form',
                display: scheme,
                link: new URL('/login', new URL(window.location.toString())),
                inputs: {
                    "username": {"type": "text", "required": true},
                    "password": {"type": "password", "required": true}
                }
            });
        }
    }

    return schemes;
}