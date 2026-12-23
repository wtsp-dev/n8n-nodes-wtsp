import type { INodeProperties } from 'n8n-workflow';

export const numberDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['number'] } },
		options: [
			{
				name: 'Check WhatsApp',
				value: 'check',
				action: 'Check if a number is on whats app',
				description: 'Get a yes or no: is the number on WhatsApp',
				routing: { request: { method: 'GET', url: '/v1/exists' } },
			},
			{
				name: 'Get Carrier',
				value: 'getCarrier',
				action: 'Get the carrier of a number',
				description: 'Get the carrier, line type, country and time zones, even for numbers not on WhatsApp',
				routing: { request: { method: 'GET', url: '/v1/carrier' } },
			},
			{
				name: 'Get Profile',
				value: 'getProfile',
				action: 'Get the whats app profile of a number',
				description: 'Get the account type, about text and, for businesses, the full public profile',
				routing: {
					request: {
						method: 'GET',
						url: '={{ $parameter.includePhoto ? "/v1/profile/full" : "/v1/profile" }}',
					},
				},
			},
		],
		default: 'check',
	},
	{
		displayName: 'Phone Number',
		name: 'phone',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. +14155550123',
		description: 'The number with its country code. Spaces, dashes and a leading 00 are fine.',
		displayOptions: { show: { resource: ['number'] } },
		routing: { send: { type: 'query', property: 'phone' } },
	},
	{
		displayName: 'Include Photo and Username',
		name: 'includePhoto',
		type: 'boolean',
		default: false,
		description:
			'Whether to also get the profile photo, on a link that does not expire, and the username. Costs more per lookup.',
		displayOptions: { show: { resource: ['number'], operation: ['getProfile'] } },
	},
];
