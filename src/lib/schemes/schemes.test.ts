import { expect, test } from 'vitest'
import { fromOpenApiData } from '.'
import { readFile } from 'node:fs/promises';

const apiString: string = await readFile('public/openapi.json', { encoding: 'utf8' });
const apiData: object = JSON.parse(apiString);

test('can process scheme', async () => {
  const schemes = await fromOpenApiData(apiData);
  expect(schemes.length).toBe(1)
})