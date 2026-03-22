import { useState } from 'react';
import { Search, Heart, Users, Award } from 'lucide-react';
import axios from 'axios';
import { calculateAge } from '../utils/api';

interface Donor {
  _id: string;
  name: string;
  gender: string;
  dob: string;
  number: string;
  country: string;
  state: string;
  city: string;
  mandal: string;
  bloodGroup: string;
}

const Home = () => {
  const [searchParams, setSearchParams] = useState({
    country: '',
    state: '',
    city: '',
    mandal: '',
    bloodGroup: ''
  });
  const [donors, setDonors] = useState<Donor[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const queryParams = new URLSearchParams();
      Object.entries(searchParams).forEach(([key, value]) => {
        if (value) queryParams.append(key, value);
      });

      const { data } = await axios.get(`http://localhost:5000/api/donors?${queryParams}`);
      setDonors(data);
      setSearched(true);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <Heart className="fill-white mx-auto mb-4" size={64} />
          <h1 className="text-5xl font-bold mb-4">Save Lives by Donating Blood</h1>
          <p className="text-xl mb-8">Every donation counts. Find donors near you.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-8">
        <div className="bg-white rounded-lg shadow-xl p-8 mb-12">
          <div className="flex items-center mb-6">
            <Search className="text-red-600 mr-2" size={28} />
            <h2 className="text-2xl font-bold text-gray-800">Find Blood Donors</h2>
          </div>

          <form onSubmit={handleSearch} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Country"
                value={searchParams.country}
                onChange={(e) => setSearchParams({ ...searchParams, country: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="State"
                value={searchParams.state}
                onChange={(e) => setSearchParams({ ...searchParams, state: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="City"
                value={searchParams.city}
                onChange={(e) => setSearchParams({ ...searchParams, city: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Mandal"
                value={searchParams.mandal}
                onChange={(e) => setSearchParams({ ...searchParams, mandal: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <select
                value={searchParams.bloodGroup}
                onChange={(e) => setSearchParams({ ...searchParams, bloodGroup: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="">Select Blood Group</option>
                {bloodGroups.map((group) => (
                  <option key={group} value={group}>{group}</option>
                ))}
              </select>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition font-semibold disabled:opacity-50"
              >
                {loading ? 'Searching...' : 'Search Donors'}
              </button>
            </div>
          </form>
        </div>

        {searched && (
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              {donors.length > 0 ? `Found ${donors.length} Donor(s)` : 'No Donors Found'}
            </h3>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {donors.map((donor) => (
                <div key={donor._id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-gray-800">{donor.name}</h4>
                      <p className="text-gray-600">{donor.gender}, {calculateAge(donor.dob)} years</p>
                    </div>
                    <span className="bg-red-600 text-white px-3 py-1 rounded-full font-bold">
                      {donor.bloodGroup}
                    </span>
                  </div>

                  <div className="space-y-2 text-gray-700">
                    <p><span className="font-semibold">Mobile:</span> {donor.number}</p>
                    <p><span className="font-semibold">Location:</span></p>
                    <p className="text-sm">
                      {donor.mandal}, {donor.city}<br />
                      {donor.state}, {donor.country}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <Users className="text-red-600 mx-auto mb-4" size={48} />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Join Donors</h3>
            <p className="text-gray-600">Register as a blood donor and help save lives in your community.</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <Heart className="text-red-600 mx-auto mb-4" size={48} />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Donate Blood</h3>
            <p className="text-gray-600">One donation can save up to three lives. Make a difference today.</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <Award className="text-red-600 mx-auto mb-4" size={48} />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Be a Hero</h3>
            <p className="text-gray-600">Regular blood donors are the real heroes of our community.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
