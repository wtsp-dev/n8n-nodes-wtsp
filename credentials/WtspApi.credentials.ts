import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class WtspApi implements ICredentialType {
	name = 'wtspApi';

	displayName = 'wtsp.dev API';

	icon: Icon = { light: 'file:../icons/wtsp.svg', dark: 'file:../icons/wtsp.dark.svg' };

	documentationUrl = 'https://wtsp.dev/docs';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			placeholder: 'wtsp_...',
			description: 'Make one in your account at https://wtsp.dev/dashboard/keys',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials?.apiKey}}',
			},
		},
	};

	// Reading the balance is free.
	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://wtsp.dev',
			url: '/v1/credits',
			method: 'GET',
		},
	};
}
