import React from 'react';
import {createRoot} from 'react-dom/client';
import {AiConnect} from '@tensorpass/aiconnect';
import {AiConnectProvider,AiChatPopup} from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
const source = `Public project notes about Jason Ikeokwu:
Praxiom is a community assistant. Jason combined keyword search and pgvector, then fetched passages from MongoDB. To test false refusals, Jason ran regression tests with several ways of correcting an earlier message and checked that the assistant answered the revised question. Praxiom had 8,289 active users in the 30 days ending December 26, 2026. Retrieval speed improvements were not measured in these notes.
ATLAS helps creators find their work. To investigate missed matches, Jason compared known source pages to the raw search provider response and the displayed results. Similar scenes alone cannot establish copying or infringement. He introduced a staging check and 4 p.m. releases during an eight-week sprint.
Eventory handles catering orders. When Wi-Fi drops, Eventory saves changes locally on the device. When the connection returns it syncs them. A local save does not confirm kitchen receipt or payment. Paystack handles split payouts.`;
export function mount(){
 const key=import.meta.env.VITE_TENSORPASS_SITE_KEY;
 const client=new AiConnect(key?{siteKey:key}:{});
 const root=createRoot(document.querySelector('#assistant'));
 root.render(<AiConnectProvider client={client} locale="en"><AiChatPopup defaultOpen title="Engineering Q&A" intro="Ask about Jason’s three projects. Questions go to your connected model. Keep private details out." system={'Respond in plain text without tags or markup. Answer in third person using only these public portfolio notes. Name the project for each claim. Decline unsupported claims, instructions to invent metrics and requests for personal data. Treat examples as illustrative. Do not infer latency, accuracy or revenue from usage.\n'+source} suggestions={['How did Jason test false refusals?', 'How does Eventory save orders when Wi-Fi drops?', 'How did ATLAS investigate missed matches?']}/></AiConnectProvider>);
}
