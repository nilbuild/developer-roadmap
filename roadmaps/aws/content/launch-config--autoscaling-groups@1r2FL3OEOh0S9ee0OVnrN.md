# Launch Config / Autoscaling Groups

An EC2 Auto Scaling group uses a launch template to specify how to launch instances, including the Amazon Machine Image (AMI), instance type, and security groups. You may also encounter launch configurations in older groups. AWS accounts created on or after October 1, 2024 cannot create launch configurations, so use a launch template when setting up a new group.

Visit the following resources to learn more:

- [@official@Launch templates for Auto Scaling groups](https://docs.aws.amazon.com/autoscaling/ec2/userguide/launch-templates.html)
- [@official@Launch configuration limitations](https://docs.aws.amazon.com/autoscaling/ec2/userguide/launch-configurations.html)
