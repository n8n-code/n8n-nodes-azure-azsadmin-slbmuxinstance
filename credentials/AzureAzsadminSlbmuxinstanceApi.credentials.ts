import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureAzsadminSlbmuxinstanceApi implements ICredentialType {
        name = 'N8nDevAzureAzsadminSlbmuxinstanceApi';

        displayName = 'Azure Azsadmin Slbmuxinstance API';

        icon: Icon = { light: 'file:../nodes/AzureAzsadminSlbmuxinstance/azure-azsadmin-slbmuxinstance.png', dark: 'file:../nodes/AzureAzsadminSlbmuxinstance/azure-azsadmin-slbmuxinstance.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Azsadmin Slbmuxinstance API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
