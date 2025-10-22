import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('CarlinhoExpress');
  
  // Form data
  email = signal('');
  password = signal('');
  rememberMe = signal(false);
  showPassword = signal(false);
  isLoading = signal(false);

  constructor() {
    // Add some interactive animations on load
    this.initAnimations();
  }

  private initAnimations() {
    // Add some delay for smooth initial animation
    setTimeout(() => {
      const card = document.querySelector('.login-card');
      if (card) {
        card.classList.add('loaded');
      }
    }, 100);
  }

  togglePasswordVisibility() {
    this.showPassword.set(!this.showPassword());
  }

  onSubmit(event: Event) {
    event.preventDefault();
    
    if (!this.email() || !this.password()) {
      this.showError('Por favor, preencha todos os campos');
      return;
    }

    if (!this.isValidEmail(this.email())) {
      this.showError('Por favor, insira um e-mail válido');
      return;
    }

    this.isLoading.set(true);

    // Simulate login process
    setTimeout(() => {
      this.isLoading.set(false);
      this.showSuccess('Login realizado com sucesso!');
      
      // Here you would typically handle the actual login logic
      console.log('Login attempt:', {
        email: this.email(),
        password: this.password(),
        rememberMe: this.rememberMe()
      });
    }, 2000);
  }

  onSocialLogin(provider: 'google' | 'microsoft') {
    console.log(`Social login with ${provider}`);
    this.showInfo(`Redirecionando para ${provider}...`);
    
    // Here you would implement the actual social login
    // For now, just show a message
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private showError(message: string) {
    this.showNotification(message, 'error');
  }

  private showSuccess(message: string) {
    this.showNotification(message, 'success');
  }

  private showInfo(message: string) {
    this.showNotification(message, 'info');
  }

  private showNotification(message: string, type: 'error' | 'success' | 'info') {
    // Create a simple notification system
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
      position: fixed;
      top: 2rem;
      right: 2rem;
      background: ${type === 'error' ? '#ef4444' : type === 'success' ? '#10b981' : '#3b82f6'};
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 12px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
      z-index: 1000;
      animation: slideIn 0.3s ease-out;
      font-family: 'Inter', sans-serif;
      font-size: 0.875rem;
      font-weight: 500;
      max-width: 300px;
    `;

    document.body.appendChild(notification);

    // Add animation styles if not already added
    if (!document.querySelector('#notification-styles')) {
      const styles = document.createElement('style');
      styles.id = 'notification-styles';
      styles.textContent = `
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideOut {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(100%);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(styles);
    }

    // Auto remove after 3 seconds
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease-in';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  }

  onForgotPassword() {
    console.log('Forgot password clicked');
    this.showInfo('Funcionalidade em desenvolvimento');
  }

  onSignUp() {
    console.log('Sign up clicked');
    this.showInfo('Redirecionando para cadastro...');
  }
}
