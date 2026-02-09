import { Component } from '@angular/core';

@Component({
  selector: 'app-financial',
  templateUrl: './financial.component.html',
  styleUrl: './financial.component.css',

})
export class FinancialComponent {
   

   services = [
    {
      title: 'Enterprise-grade security',
      text: 'Built to meet the highest security standards, crucial for industries such as banking and finance.',
      icon: 'fas fa-shield-alt'
    },
    {
      title: 'Version Control',
      text: 'Track changes to be adaptable, restore previous versions, and streamline content publishing.',
      icon: 'fas fa-code-branch'
    },
    {
      title: 'Buildpipeline',
      text: 'Lead capturing with the advanced form builder, combined with automated email notifications.',
      icon: 'fas fa-cogs'
    },
    {
      title: 'Flexible Deployment Options',
      text: 'Choose your deployment method for maximum scalability and control.',
      icon: 'fas fa-cloud-upload-alt'
    },
    {
      title: 'Ensure compliance',
      text: 'Track changes with audit logs and manage policies for full transparency.',
      icon: 'fas fa-check-circle'
    },
    {
      title: 'Easy-to-learn and Use',
      text: 'Our CMS platform allows you to manage multiple websites from a single interface.',
      icon: 'fas fa-user-check'
    },
    {
      title: 'WYSIWYG Content creation',
      text: 'Create and edit sites through an intuitive interface for collaborative work.',
      icon: 'fas fa-edit'
    }
  ];
}
