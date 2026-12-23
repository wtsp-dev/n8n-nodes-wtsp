import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { channelDescription } from './channel';
import { numberDescription } from './number';

export class Wtsp implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'wtsp.dev',
		name: 'wtsp',
		icon: { light: 'file:../../icons/wtsp.svg', dark: 'file:../../icons/wtsp.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Check WhatsApp numbers and read their profiles, carriers and WhatsApp channels',
		defaults: {
			name: 'wtsp.dev',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'wtspApi', required: true }],
		requestDefaults: {
			baseURL: 'https://wtsp.dev',
			headers: { Accept: 'application/json' },
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Channel', value: 'channel' },
					{ name: 'Phone Number', value: 'number' },
				],
				default: 'number',
			},
			...numberDescription,
			...channelDescription,
		],
	};
}
