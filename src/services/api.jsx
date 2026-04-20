import axios from 'axios';

// Exchange Rate API
const EXCHANGE_API_URL = 'https://api.exchangerate-api.com/v4/latest/INR';

export const fetchExchangeRates = async () => {
  try {
    const response = await axios.get(EXCHANGE_API_URL);
    return response.data;
  } catch (error) {
    console.error('Error fetching exchange rates:', error);
    return null;
  }
};

// Financial News API (Optional)
export const fetchFinancialNews = async () => {
  try {
    // Note: You would need an API key for actual news
    // This is a mock response
    return {
      articles: [
        {
          title: "5 Ways to Save Money on Monthly Expenses",
          description: "Learn effective strategies to reduce your monthly spending...",
          url: "#",
          source: "Finance Daily"
        },
        {
          title: "Investment Tips for Beginners",
          description: "Start your investment journey with these simple tips...",
          url: "#",
          source: "Money Times"
        },
        {
          title: "Understanding Your Credit Score",
          description: "Everything you need to know about credit scores...",
          url: "#",
          source: "Credit Wise"
        }
      ]
    };
  } catch (error) {
    console.error('Error fetching news:', error);
    return null;
  }
};