"use client";

import React, { useState } from "react";
import Link from "next/link";

export const CoinInfo = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="flex flex-col gap-8">
            <section>
                <h3 className="text-2xl font-bold text-[#1A1E29] dark:text-white mb-4">
                    About Ethereum
                </h3>
                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    Ethereum Price Data
                </h4>
                <p className="text-base text-muted-foreground leading-relaxed">
                    Ethereum (ETH) currently has a price of $3.2k and is down -0.28% over the last 24 hours. The cryptocurrency is ranked 2 with a market cap of $382.8B. Over the last 24 hours, it saw $39.6B of trading volume. The token has a circulating supply of 120.7M tokens out of a total supply of 120.7M tokens.
                </p>
            </section>

            <section>
                <h3 className="text-2xl font-bold text-[#1A1E29] dark:text-white mb-4">
                    What is Ethereum
                </h3>
                <p className="text-base text-muted-foreground leading-relaxed mb-4">
                    Ethereum is a decentralized digital platform that enables peer-to-peer transactions and smart contracts without the need for intermediaries. It uses blockchain technology to record secure and transparent transactions. Ethereum functions as both a medium of exchange and a foundation for decentralized applications (dApps).
                </p>
                <p className="text-base text-muted-foreground leading-relaxed mb-4">
                    Unique features of Ethereum (ETH).
                </p>
                <p className="text-base text-muted-foreground leading-relaxed mb-4">
                    Decentralization. Ethereum runs on a distributed network called the blockchain, which is maintained by many independent nodes. No single entity can control or manipulate the network, which reduces censorship and single-point failures.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed mb-4">
                    Consensus and Proof-of-Stake. Transactions are validated through a consensus mechanism called Proof-of-Stake (PoS), where validators create new blocks and secure the network. This process is energy-efficient compared to Proof-of-Work and allows for greater scalability.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed mb-4">
                    Transparency with pseudonymity. All Ethereum transactions are recorded on a public ledger, which enables traceability of funds, while user identities remain pseudonymous unless linked to real-world information.
                </p>

                <h3 className="text-2xl font-bold text-[#1A1E29] dark:text-white mb-4 mt-8">
                    Advantages
                </h3>
                <p className="text-base text-muted-foreground leading-relaxed mb-4">
                    Ethereum offers programmable money and smart contracts, allowing developers to build decentralized applications (dApps) ranging from financial services (DeFi) to digital art (NFTs). Its vast ecosystem and composability make it a hub for innovation in the blockchain space.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed mb-4">
                    <strong>Risks and considerations.</strong>
                    <br />
                    Ethereum prices can be highly volatile. Transactions can be irreversible, so users must take care with wallets and private keys. Regulatory frameworks vary by country and can affect access, taxation, and legal status. There are also risks from smart contract vulnerabilities and market fluctuations.
                </p>

                {isExpanded && (
                    <>
                        <h3 className="text-2xl font-bold text-[#1A1E29] dark:text-white mb-4 mt-8">
                            History of Ethereum
                        </h3>
                        <p className="text-base text-muted-foreground leading-relaxed mb-4">
                            Proposed in late 2013 by programmer Vitalik Buterin, Ethereum was crowdsourced in 2014 and the network went live on July 30, 2015. Since its inception, it has undergone several planned upgrades, known as hard forks, to improve functionality, performance, and security. The most significant upgrade was 'The Merge' in September 2022, transitioning the network from Proof-of-Work (PoW) to Proof-of-Stake (PoS), reducing its energy consumption by over 99%.
                        </p>

                        <h3 className="text-2xl font-bold text-[#1A1E29] dark:text-white mb-4 mt-8">
                            The Ethereum Ecosystem
                        </h3>
                        <p className="text-base text-muted-foreground leading-relaxed mb-4">
                            Ethereum is home to thousands of decentralized applications (dApps) in categories such as finance (DeFi), gaming, art (NFTs), and social media. It serves as the layer 1 foundation for many layer 2 solutions like Arbitrum, Optimism, and Polygon, which aim to increase transaction speed and reduce costs while inheriting Ethereum's security.
                        </p>

                        <h3 className="text-2xl font-bold text-[#1A1E29] dark:text-white mb-4 mt-8">
                            Future Roadmap
                        </h3>
                        <p className="text-base text-muted-foreground leading-relaxed mb-4">
                            The Ethereum roadmap includes improvements categorized into The Surge, The Scourge, The Verge, The Purge, and The Splurge. These phases focus on enhancing scalability through sharding and rollups, ensuring reliable access to data, simplifying the protocol for easier verification, removing old historical data to reduce node requirements, and adding various maintenance upgrades.
                        </p>
                    </>
                )}

                <div className="flex justify-center mt-4">
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="text-blue-600 underline font-medium hover:text-blue-800 transition-colors"
                    >
                        {isExpanded ? "Read Less" : "Read More"}
                    </button>
                </div>
            </section>
        </div>
    );
};
