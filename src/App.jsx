import './App.css'

function App() {
  const plans = [
    {
      name: 'Starter',
      price: '0',
      period: null,
      description: 'One app · Unlimited users',
      features: [
        'Lead management',
        'Task tracking',
        'Basic analytics',
        'Cloud access'
      ],
      buttonText: 'Start Now',
      buttonStyle: 'primary',
      highlighted: false
    },
    {
      name: 'Standard',
      price: '599',
      period: 'per user / month',
      description: null,
      features: [
        'All CRM apps',
        'Advanced analytics',
        'Team collaboration',
        'Email support'
      ],
      buttonText: 'Buy Now',
      buttonStyle: 'primary',
      highlighted: true
    },
    {
      name: 'Enterprise',
      price: '899',
      period: 'per user / month',
      description: null,
      features: [
        'All Standard features',
        'Custom workflows',
        'API access',
        'Priority support'
      ],
      buttonText: 'Contact Sales',
      buttonStyle: 'secondary',
      highlighted: false
    }
  ]

  return (
    <div className="pricing-container">
      <div className="pricing-header">
        <h1>Simple, Transparent Pricing</h1>
        <p>Choose a plan that fits your team and scale as you grow.</p>
      </div>

      <div className="pricing-cards">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`pricing-card ${plan.highlighted ? 'highlighted' : ''}`}
          >
            <h2 className="plan-name">{plan.name}</h2>

            <div className="price-container">
              <span className="currency">₹</span>
              <span className="price">{plan.price}</span>
            </div>

            {plan.period && <p className="period">{plan.period}</p>}
            {plan.description && <p className="description">{plan.description}</p>}

            <ul className="features-list">
              {plan.features.map((feature, idx) => (
                <li key={idx}>
                  <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            <button className={`cta-button ${plan.buttonStyle}`}>
              {plan.buttonText}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App