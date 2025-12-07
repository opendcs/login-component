import { OpenApiBuilder, OpenAPIObject } from "openapi3-ts/oas30";
import type { Input, Scheme } from "./Scheme.types";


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
export async function fromOpenApiData(spec: Record<string, any>) : Promise<Array<Scheme>> {
    const schemes: Array<Scheme> = Array.of();
    if (spec.components != null) {
        const apiSchemes = spec.components.securitySchemes!;
        for (const scheme in apiSchemes)
        {
            const option: Scheme = apiSchemes[scheme]['x-login-option'];
            schemes.push(option);
        }
            
    }
    return schemes;
}