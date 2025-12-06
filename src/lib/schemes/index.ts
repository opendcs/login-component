import type { Scheme } from "./Scheme.types";


export async function fromOpenApiUrl(url: URL) : Promise<Array<Scheme>> {
    
    const res = await fetch(url);
    if (res.ok)
    {
        const data = await res.json();
        return fromOpenApiData(data);
    }
    return Array.of();
}


// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function fromOpenApiData(spec: any) : Promise<Array<Scheme>> {
    const schemes: Array<Scheme> = Array.of();
    const apiSchemes = spec.components.securitySchemes;
        for (const scheme in apiSchemes)
        {
            schemes.push({
                type: 'Form',
                display: scheme,
                link: new URL('/login', new URL(globalThis.location.toString())),
                inputs: {
                    "username": {"type": "text", "required": true},
                    "password": {"type": "password", "required": true}
                }
            });
        }
    return schemes;
}