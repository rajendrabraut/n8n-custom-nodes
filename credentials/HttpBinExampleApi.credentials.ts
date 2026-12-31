import type { IAuthenticateGeneric, ICredentialTestRequest, ICredentialType, INodeProperties } from 'n8n-workflow';

/**
 * Example API-key credential. Copy this file for a real service and change the
 * header name, base URL and test request.
 */
export class HttpBinExampleApi implements ICredentialType {
  name = 'httpBinExampleApi';
  displayName = 'HttpBin Example API';
  documentationUrl = 'https://httpbin.org';

  properties: INodeProperties[] = [
    {
      displayName: 'API Key',
      name: 'apiKey',
      type: 'string',
      typeOptions: { password: true },
      default: '',
      required: true,
    },
  ];

  authenticate: IAuthenticateGeneric = {
    type: 'generic',
    properties: {
      headers: { 'X-API-Key': '={{$credentials.apiKey}}' },
    },
  };

  test: ICredentialTestRequest = {
    request: { baseURL: 'https://httpbin.org', url: '/headers' },
  };
}
