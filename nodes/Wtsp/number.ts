import type { INodeProperties } from 'n8n-workflow';
import { outputParameters, shapeOutput, type OutputField } from './output';

const CARRIER_FIELDS: OutputField[] = [
	{ name: 'Phone Number', value: 'phone', simplified: true },
	{ name: 'Carrier', value: 'carrier', simplified: true },
	{ name: 'Line Type', value: 'lineType', simplified: true },
	{ name: 'Is Mobile', value: 'isMobile', simplified: true },
	{ name: 'Country Code', value: 'country', simplified: true },
	{ name: 'Country Name', value: 'countryName', simplified: true },
	{ name: 'Location', value: 'location', simplified: true },
	{ name: 'Time Zones', value: 'timezones', simplified: true },
	{ name: 'Calling Code', value: 'countryCallingCode' },
	{ name: 'International Format', value: 'international' },
	{ name: 'National Format', value: 'national' },
];

const PROFILE_FIELDS: OutputField[] = [
	{ name: 'Phone Number', value: 'phone', simplified: true },
	{ name: 'Has WhatsApp', value: 'hasWhatsApp', simplified: true },
	{ name: 'Account Type', value: 'accountType', simplified: true },
	{ name: 'Business Name', value: 'name', path: 'business.displayName', simplified: true },
	{ name: 'About', value: 'about', path: 'profile.about', simplified: true },
	{ name: 'Categories', value: 'categories', path: 'business.categories', simplified: true },
	{ name: 'Email', value: 'email', path: 'business.email', simplified: true },
	{ name: 'Websites', value: 'websites', path: 'business.websites', simplified: true },
	{ name: 'Username', value: 'username', simplified: true },
	{ name: 'Photo', value: 'photo', path: 'profile.picUrl', simplified: true },
	{ name: 'Address', value: 'address', path: 'business.address' },
	{ name: 'Business Description', value: 'description', path: 'business.description' },
	{ name: 'Country Code', value: 'country', path: 'identity.countryCode' },
	{ name: 'Facebook Page', value: 'facebookPage', path: 'business.linkedFacebookPage' },
	{ name: 'Member Since', value: 'memberSince', path: 'business.memberSince' },
	{ name: 'Opening Hours', value: 'hours', path: 'business.hours' },
	{ name: 'Time Zone', value: 'timezone', path: 'business.timezone' },
	{ name: 'Verification Level', value: 'verifiedLevel', path: 'business.verifiedLevel' },
];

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
				action: 'Check number',
				description: 'Get a yes or no: is the number on WhatsApp',
				routing: { request: { method: 'GET', url: '/v1/exists' } },
			},
			{
				name: 'Get Carrier',
				value: 'getCarrier',
				action: 'Get number carrier',
				description: 'Retrieve the carrier, line type, country and time zones of any phone number',
				routing: {
					request: { method: 'GET', url: '/v1/carrier' },
					output: { postReceive: [shapeOutput(CARRIER_FIELDS)] },
				},
			},
			{
				name: 'Get Profile',
				value: 'getProfile',
				action: 'Get number profile',
				description: 'Retrieve the WhatsApp profile of a number, with contact details for businesses',
				routing: {
					request: {
						method: 'GET',
						url: '={{ $parameter.includePhoto ? "/v1/profile/full" : "/v1/profile" }}',
					},
					output: { postReceive: [shapeOutput(PROFILE_FIELDS)] },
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
	...outputParameters({ resource: ['number'], operation: ['getCarrier'] }, CARRIER_FIELDS),
	...outputParameters({ resource: ['number'], operation: ['getProfile'] }, PROFILE_FIELDS),
];
