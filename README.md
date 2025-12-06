# Generic Login Component

The purpose of this component is to provide a sharable multi identity provider login component.

Primarily it will process some OpenAPI SecurityScheme extension fields that will be documented.
However, component itself will simply take sufficient definitions to render so it can be used in other ways as well.


We also intend to release a WebComponent version of this for those not wanting to use react, at least directly.

given the difficulties of ver generic components the tentative plan is:

- standalone library to process OpenAPI extensions and define "login component" inputs
- React component with specific theme control exposed
- React Bootstrap component
- React component for at least one other framework

starting with the first 2 and expanding as time permits
