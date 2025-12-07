import { useState, useEffect } from 'react';
import { Star, MessageSquare } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Link } from 'react-router-dom';

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  created_at: string;
  featured: boolean;
}

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('approved', true)
      .order('featured', { ascending: false })
      .order('created_at', { ascending: false });

    if (!error && data) {
      setReviews(data);
    }
    setLoading(false);
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, index) => (
          <Star
            key={index}
            size={20}
            className={index < rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}
          />
        ))}
      </div>
    );
  };

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-50 to-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Client Testimonials
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
              See what our satisfied customers have to say about our cleaning services
            </p>
            <div className="flex items-center justify-center gap-4 text-2xl font-bold text-gray-900">
              <Star className="text-yellow-500 fill-yellow-500" size={32} />
              <span>4.4 Average Rating</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center text-gray-600">Loading reviews...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className={`bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all ${
                    review.featured ? 'ring-2 ring-blue-600' : ''
                  }`}
                >
                  {review.featured && (
                    <div className="inline-block bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
                      FEATURED
                    </div>
                  )}
                  {renderStars(review.rating)}
                  <p className="text-gray-700 mt-4 mb-4 leading-relaxed italic">
                    "{review.comment}"
                  </p>
                  <p className="font-bold text-gray-900">{review.name}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-blue-50 to-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MessageSquare className="text-blue-600 mx-auto mb-6" size={64} />
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Share Your Experience
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            We'd love to hear about your experience with our cleaning services.
            Your feedback helps us improve and helps others make informed decisions.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
          >
            <MessageSquare size={24} />
            Leave a Review
          </Link>
        </div>
      </section>
    </div>
  );
}
