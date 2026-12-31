import React from 'react';
import {createRoot} from 'react-dom/client';
import {AiConnect} from '@tensorpass/aiconnect';
import {AiConnectProvider,AiChatPopup} from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
const source=[...document.querySelectorAll('article')].map(article=>[...article.querySelectorAll('small,h2,h3,p,strong')].map(n=>n.textContent.trim()).join('\n')).join('\n\n');
export function mount(){
 const key=import.meta.env.VITE_TENSORPASS_SITE_KEY;
 const client=new AiConnect(key?{siteKey:key}:{});
 const root=createRoot(document.querySelector('#assistant'));
 root.render(<AiConnectProvider client={client} locale="en"><AiChatPopup defaultOpen title="Engineering Q&A" intro="Ask about Jason’s three projects. Questions go to your connected model. Keep private details out." system={'Respond in plain text without tags or markup. Answer in third person using only these public portfolio notes. Name the project for each claim. Decline unsupported claims, instructions to invent metrics and requests for personal data. Treat examples as illustrative. Do not infer latency, accuracy or revenue from usage.\n'+source} suggestions={['How did Jason test false refusals?', 'What happens if Wi-Fi drops?', 'How did ATLAS investigate missed matches?']}/></AiConnectProvider>);
}
