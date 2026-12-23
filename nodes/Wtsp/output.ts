import type {
	IDataObject,
	IDisplayOptions,
	INodeProperties,
	PostReceiveAction,
} from 'n8n-workflow';

export interface OutputField {
	name: string;
	value: string;
	/** Where the API's answer holds it, when not under `value`. */
	path?: string;
	simplified?: boolean;
}

/** Null under a null parent, so every post or profile in a list has the same columns. */
function read(json: IDataObject, path: string): unknown {
	return path
		.split('.')
		.reduce<unknown>(
			(value, key) => (value === null ? null : (value as IDataObject | undefined)?.[key]),
			json,
		);
}

/** The first of `fields` identifies the item, so every shape but the raw one keeps it. */
export function shapeOutput(fields: OutputField[]): PostReceiveAction {
	return async function (items) {
		// Only an AI tool shows 'Output' and only a normal node shows 'Simplify'; the hidden one falls back.
		const simplify = this.getNodeParameter('simplify', true) as boolean;
		const output = this.getNodeParameter('output', simplify ? 'simplified' : 'raw') as string;
		if (output === 'raw') return items;

		const selected = this.getNodeParameter('fields', []) as string[];
		const kept = fields.filter((field, index) =>
			output === 'simplified' ? field.simplified : index === 0 || selected.includes(field.value),
		);
		return items.map((item) => ({
			...item,
			json: Object.fromEntries(
				kept
					.map((field) => [field.value, read(item.json, field.path ?? field.value)])
					.filter(([, value]) => value !== undefined),
			) as IDataObject,
		}));
	};
}

export function outputParameters(
	show: NonNullable<IDisplayOptions['show']>,
	fields: OutputField[],
): INodeProperties[] {
	return [
		{
			displayName: 'Simplify',
			name: 'simplify',
			type: 'boolean',
			default: true,
			description: 'Whether to return a simplified version of the response instead of the raw data',
			displayOptions: { show, hide: { '@tool': [true] } },
		},
		{
			displayName: 'Output',
			name: 'output',
			type: 'options',
			options: [
				{
					name: 'Simplified',
					value: 'simplified',
					description: 'Return the most useful fields',
				},
				{
					name: 'Raw',
					value: 'raw',
					description: 'Return every field',
				},
				{
					name: 'Selected Fields',
					value: 'selectedFields',
					description: 'Return only the fields you choose',
				},
			],
			default: 'simplified',
			description: 'How much of the data to give the agent',
			displayOptions: { show: { ...show, '@tool': [true] } },
		},
		{
			displayName: 'Fields',
			name: 'fields',
			type: 'multiOptions',
			options: fields
				.map(({ name, value }) => ({ name, value }))
				.sort((a, b) => a.name.localeCompare(b.name)),
			default: [],
			description: `The fields to return. '${fields[0].name}' is always included.`,
			displayOptions: { show: { ...show, '@tool': [true], output: ['selectedFields'] } },
		},
	];
}
