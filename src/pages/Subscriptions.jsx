
import { useState } from 'react';
import {
  CreditCard,
  CheckCircle,
  Crown,
  Star,
  Zap
} from 'lucide-react';

const plans = [
  {
    id: 'basic',
    name: 'Basic',
    price: 499,
    description: 'A great start for your learning journey.',
    icon: Zap,
    features: [
      'Access to beginner courses',
      'Practice tests',
      'Assignment access',
      'Basic learning support'
    ]
  },
  {
    id: 'standard',
    name: 'Standard',
    price: 799,
    description: 'More learning opportunities and support.',
    icon: Star,
    features: [
      'Everything in Basic',
      'Intermediate courses',
      'Teacher guidance',
      'Internship opportunities',
      'Progress tracking'
    ]
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 1199,
    description: 'The complete learning experience.',
    icon: Crown,
    features: [
      'Everything in Standard',
      'Advanced courses',
      'Priority teacher support',
      'Career guidance',
      'Certificate eligibility'
    ]
  }
];

function Subscriptions() {
  const currentUser = JSON.parse(
    localStorage.getItem('edubridge_current_user') || 'null'
  );

  const [subscriptions, setSubscriptions] = useState(() =>
    JSON.parse(
      localStorage.getItem('edubridge_subscriptions') || '[]'
    )
  );

  const isAdmin = currentUser?.role === 'admin';
  const isStudent = currentUser?.role === 'student';

  const mySubscription = subscriptions.find(
    (item) => String(item.studentId) === String(currentUser?.id)
  );

  const subscribe = (plan) => {
    if (!isStudent) {
      alert('Please log in as a student to select a plan.');
      return;
    }

    const confirmed = window.confirm(
      `Confirm your demo subscription to ${plan.name} for ₹${plan.price}/month? No real payment will be made.`
    );

    if (!confirmed) return;

    const subscription = {
      id: crypto.randomUUID(),
      studentId: currentUser.id,
      studentName: currentUser.fullName,
      studentEmail: currentUser.email,
      planId: plan.id,
      planName: plan.name,
      price: plan.price,
      status: 'Active',
      startDate: new Date().toISOString(),
      paymentMode: 'Demo Payment'
    };

    const updated = [
      ...subscriptions.filter(
        (item) => String(item.studentId) !== String(currentUser.id)
      ),
      subscription
    ];

    setSubscriptions(updated);

    localStorage.setItem(
      'edubridge_subscriptions',
      JSON.stringify(updated)
    );

    alert(`${plan.name} plan activated successfully!`);
  };

  if (!currentUser || (!isAdmin && !isStudent)) {
    return (
      <div className="page-container">
        <h2>Please log in to access subscription plans.</h2>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <CreditCard size={32} />
        <h1>EduBridge Subscription Plans</h1>
        <p>Choose a plan that supports your learning goals.</p>
      </div>

      {isStudent && mySubscription && (
        <div className="dashboard-card">
          <h2>
            <CheckCircle size={22} /> Your Current Subscription
          </h2>
          <h3>{mySubscription.planName} Plan</h3>
          <p>Price: ₹{mySubscription.price}/month</p>
          <p>Status: {mySubscription.status}</p>
          <p>
            Started on:{' '}
            {new Date(mySubscription.startDate).toLocaleDateString('en-IN')}
          </p>
          <p>Payment type: Demo Payment</p>
        </div>
      )}

      {isStudent && (
        <h2>
          {mySubscription ? 'Change Your Plan' : 'Choose Your Plan'}
        </h2>
      )}

      {isStudent && (
        <div className="subscription-plans">
          {plans.map((plan) => {
            const PlanIcon = plan.icon;
            const isCurrent = mySubscription?.planId === plan.id;

            return (
              <div className="dashboard-card" key={plan.id}>
                <PlanIcon size={35} />

                <h2>{plan.name}</h2>

                <h1>
                  ₹{plan.price}
                  <small>/month</small>
                </h1>

                <p>{plan.description}</p>

                <h3>Plan Features</h3>

                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <CheckCircle size={15} /> {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => subscribe(plan)}
                  disabled={isCurrent}
                >
                  {isCurrent ? 'Current Plan' : 'Choose Plan'}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {isAdmin && (
        <section className="dashboard-card">
          <h2>Subscription Overview</h2>

          <h3>Total Subscriptions: {subscriptions.length}</h3>

          <h3>
            Active Subscriptions:{' '}
            {subscriptions.filter(
              (item) => item.status === 'Active'
            ).length}
          </h3>

          {subscriptions.length === 0 ? (
            <p>No student subscriptions yet.</p>
          ) : (
            subscriptions.map((item) => (
              <div key={item.id}>
                <h3>{item.studentName}</h3>
                <p>Email: {item.studentEmail}</p>
                <p>Plan: {item.planName}</p>
                <p>Price: ₹{item.price}/month</p>
                <p>Status: {item.status}</p>
                <p>Payment: {item.paymentMode}</p>
                <hr />
              </div>
            ))
          )}
        </section>
      )}
    </div>
  );
}

export default Subscriptions;
