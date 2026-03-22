import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_BASE_URL
});

export const setAuthToken = (token: string | null) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

export const getDietPlan = (lastDonatedDate: string) => {
  const donationDate = new Date(lastDonatedDate);
  const daysSinceDonation = Math.floor((Date.now() - donationDate.getTime()) / (1000 * 60 * 60 * 24));

  if (daysSinceDonation <= 7) {
    return {
      phase: 'Immediate Recovery (0-7 days)',
      recommendations: [
        'Drink plenty of fluids - at least 2-3 liters of water daily',
        'Eat iron-rich foods: red meat, spinach, beans, lentils, fortified cereals',
        'Vitamin C helps iron absorption: oranges, tomatoes, bell peppers',
        'Avoid strenuous exercise for 24-48 hours',
        'Get adequate rest and sleep (7-8 hours)',
        'Eat protein-rich foods: eggs, fish, chicken, dairy products'
      ]
    };
  } else if (daysSinceDonation <= 30) {
    return {
      phase: 'Recovery Phase (1-4 weeks)',
      recommendations: [
        'Continue iron-rich diet: leafy greens, red meat, seafood',
        'Include vitamin B12 sources: eggs, dairy, fortified foods',
        'Folate-rich foods: broccoli, Brussels sprouts, asparagus',
        'Maintain hydration levels',
        'Resume normal exercise routine gradually',
        'Consider iron supplements if recommended by doctor'
      ]
    };
  } else {
    return {
      phase: 'Maintenance Phase',
      recommendations: [
        'Maintain a balanced, nutritious diet',
        'Regular iron intake through diet',
        'Stay hydrated',
        'You can donate again after 3 months (for whole blood)',
        'Keep up healthy lifestyle habits',
        'Monitor your health regularly'
      ]
    };
  }
};

export const calculateAge = (dob: string) => {
  const birthDate = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
};
