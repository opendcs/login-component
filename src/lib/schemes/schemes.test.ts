import { expect, test } from 'vitest';
import { fromOpenApiData } from '.';
import { readFile } from 'node:fs/promises';
import type { Scheme } from './Scheme.types';


test('can process scheme', async () => {
  const apiString: string = await readFile('test-data/api-single-basic.json', { encoding: 'utf8' });
  const apiData: object = JSON.parse(apiString);

  const schemes = await fromOpenApiData(apiData);
  expect(schemes.length).toBe(1)
  
  const scheme: Scheme = schemes[0];
  expect(scheme.type).toBe("Form");
  expect(scheme.inputs.username.type).toBe("text");
  expect(scheme.inputs.password.type).toBe("password");
})