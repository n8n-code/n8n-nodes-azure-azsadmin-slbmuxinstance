import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureAzsadminSlbmuxinstance implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Azsadmin Slbmuxinstance',
                name: 'N8nDevAzureAzsadminSlbmuxinstance',
                icon: { light: 'file:./azure-azsadmin-slbmuxinstance.png', dark: 'file:./azure-azsadmin-slbmuxinstance.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Software load balancer multiplexes operation endpoints and objects.',
                defaults: { name: 'Azure Azsadmin Slbmuxinstance' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureAzsadminSlbmuxinstanceApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
