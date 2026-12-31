import {
  NodeApiError,
  NodeConnectionTypes,
  type IExecuteFunctions,
  type IHttpRequestOptions,
  type INodeExecutionData,
  type INodeType,
  type INodeTypeDescription,
  type JsonObject,
} from 'n8n-workflow';

/**
 * Example programmatic node: sends each input item to httpbin.org and returns the echo.
 * Use it as the template for real custom nodes: one folder per node under nodes/,
 * registered in package.json under "n8n.nodes".
 */
export class HttpBinExample implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'HttpBin Example',
    name: 'httpBinExample',
    icon: 'file:httpbin.svg',
    group: ['transform'],
    version: 1,
    subtitle: '={{$parameter["method"]}}',
    description: 'Sends each item to httpbin.org and returns what it echoes back',
    defaults: { name: 'HttpBin Example' },
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [{ name: 'httpBinExampleApi', required: true }],
    properties: [
      {
        displayName: 'Method',
        name: 'method',
        type: 'options',
        options: [
          { name: 'GET', value: 'GET' },
          { name: 'POST', value: 'POST' },
        ],
        default: 'POST',
      },
      {
        displayName: 'Send Item as Body',
        name: 'sendBody',
        type: 'boolean',
        default: true,
        displayOptions: { show: { method: ['POST'] } },
      },
    ],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();
    const results: INodeExecutionData[] = [];

    for (let i = 0; i < items.length; i++) {
      const method = this.getNodeParameter('method', i) as 'GET' | 'POST';
      const sendBody = method === 'POST' && (this.getNodeParameter('sendBody', i, true) as boolean);

      const request: IHttpRequestOptions = {
        method,
        url: `https://httpbin.org/${method.toLowerCase()}`,
        json: true,
        ...(sendBody ? { body: items[i].json } : {}),
      };

      try {
        const response = (await this.helpers.httpRequestWithAuthentication.call(
          this,
          'httpBinExampleApi',
          request,
        )) as JsonObject;
        results.push({ json: response, pairedItem: { item: i } });
      } catch (error) {
        if (this.continueOnFail()) {
          results.push({ json: { error: (error as Error).message }, pairedItem: { item: i } });
          continue;
        }
        throw new NodeApiError(this.getNode(), error as JsonObject, { itemIndex: i });
      }
    }

    return [results];
  }
}
