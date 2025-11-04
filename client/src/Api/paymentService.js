class PaymentService {
  constructor() {
    this.razorpayKeyId = import.meta.env.VITE_RAZORPAY_KEY_ID;
  }

  loadRazorpayScript() {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  async initiatePayment(options) {
    const isScriptLoaded = await this.loadRazorpayScript();
    
    if (!isScriptLoaded) {
      throw new Error('Razorpay SDK failed to load');
    }

    const paymentOptions = {
      key: this.razorpayKeyId,
      amount: options.amount * 100,
      currency: 'INR',
      name: 'SpaceWala',
      description: options.description || 'Package Payment',
      order_id: options.orderId,
      handler: options.onSuccess,
      prefill: {
        name: '',
        email: '',
        contact: ''
      },
      theme: {
        color: '#4F46E5'
      },
      modal: {
        ondismiss: options.onCancel || (() => {})
      }
    };

    const razorpay = new window.Razorpay(paymentOptions);
    razorpay.open();
  }
}

export default new PaymentService();