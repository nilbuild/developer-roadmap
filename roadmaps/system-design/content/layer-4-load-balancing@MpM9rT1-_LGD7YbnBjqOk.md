# Layer 4 Load Balancing

Layer 4 load balancers look at info at the transport layer to decide how to distribute requests. Generally, this involves the source, destination IP addresses, and ports in the header, but not the contents of the packet. Layer 4 load balancers forward network packets to and from the upstream server, performing Network Address Translation (NAT).

Visit the following resources to learn more:

- [@article@Layer 4 Load Balancing](https://www.f5.com/glossary/layer-4-load-balancing)
- [@video@What are L4 Load Balancers and how do they work?](https://www.youtube.com/watch?v=RcarDmgWezY)
- [@article@Practical Guide to L4 vs L7 Load Balancing](https://builder.aws.com/content/3JLoq3PiGaiIxA1dYA7vRkyyIju/decoding-load-balancers-a-practical-guide-to-l4-vs-l7-routing)
- [@video@Load Balancers: Algorithms, L4 vs L7, Failover](https://www.youtube.com/watch?v=WmzB4MJcCiU)