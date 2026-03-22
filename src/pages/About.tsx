import { Heart, Droplet, Info, ArrowRight } from 'lucide-react';

const About = () => {
  const bloodGroups = [
    { type: 'A+', canDonateTo: ['A+', 'AB+'], canReceiveFrom: ['A+', 'A-', 'O+', 'O-'] },
    { type: 'A-', canDonateTo: ['A+', 'A-', 'AB+', 'AB-'], canReceiveFrom: ['A-', 'O-'] },
    { type: 'B+', canDonateTo: ['B+', 'AB+'], canReceiveFrom: ['B+', 'B-', 'O+', 'O-'] },
    { type: 'B-', canDonateTo: ['B+', 'B-', 'AB+', 'AB-'], canReceiveFrom: ['B-', 'O-'] },
    { type: 'AB+', canDonateTo: ['AB+'], canReceiveFrom: ['All Blood Groups'] },
    { type: 'AB-', canDonateTo: ['AB+', 'AB-'], canReceiveFrom: ['AB-', 'A-', 'B-', 'O-'] },
    { type: 'O+', canDonateTo: ['O+', 'A+', 'B+', 'AB+'], canReceiveFrom: ['O+', 'O-'] },
    { type: 'O-', canDonateTo: ['All Blood Groups'], canReceiveFrom: ['O-'] }
  ];

  const benefits = [
    {
      title: 'Saves Lives',
      description: 'One donation can save up to three lives. Your blood can help accident victims, surgery patients, and people with blood disorders.'
    },
    {
      title: 'Health Benefits',
      description: 'Regular blood donation helps reduce iron levels, lowers risk of heart disease, and provides a free health screening.'
    },
    {
      title: 'Stimulates Blood Production',
      description: 'After donation, your body works to replenish the blood loss, stimulating the production of new blood cells.'
    },
    {
      title: 'Free Health Check',
      description: 'Every time you donate, you receive a mini health check including blood pressure, temperature, and hemoglobin levels.'
    },
    {
      title: 'Burns Calories',
      description: 'Donating blood can burn up to 650 calories as your body works to replenish the lost blood.'
    },
    {
      title: 'Reduces Cancer Risk',
      description: 'Regular blood donation helps maintain healthy iron levels, which may reduce the risk of certain cancers.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <Heart className="fill-white mx-auto mb-4" size={64} />
          <h1 className="text-5xl font-bold mb-4">About Blood Donation</h1>
          <p className="text-xl">Learn about the importance of blood donation and how you can help save lives</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-lg shadow-xl p-8 mb-12">
            <div className="flex items-center mb-6">
              <Info className="text-red-600 mr-2" size={32} />
              <h2 className="text-3xl font-bold text-gray-800">Why Donate Blood?</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-gradient-to-br from-red-50 to-white p-6 rounded-lg border border-red-100">
                  <h3 className="text-xl font-bold text-red-600 mb-2">{benefit.title}</h3>
                  <p className="text-gray-700">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-xl p-8 mb-12">
            <div className="flex items-center mb-6">
              <Droplet className="text-red-600 mr-2" size={32} />
              <h2 className="text-3xl font-bold text-gray-800">Blood Group Compatibility</h2>
            </div>

            <p className="text-gray-700 mb-8">
              Understanding blood group compatibility is crucial for safe blood transfusions. Each blood type has specific donors and recipients it can interact with safely.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {bloodGroups.map((group) => (
                <div key={group.type} className="border-2 border-red-200 rounded-lg p-6 hover:shadow-lg transition">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-red-600">{group.type}</h3>
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
                      Blood Type
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center mb-2">
                        <ArrowRight className="text-green-600 mr-2" size={20} />
                        <span className="font-semibold text-gray-800">Can Donate To:</span>
                      </div>
                      <p className="text-gray-700 ml-7">
                        {Array.isArray(group.canDonateTo) ? group.canDonateTo.join(', ') : group.canDonateTo}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center mb-2">
                        <ArrowRight className="text-blue-600 mr-2" size={20} />
                        <span className="font-semibold text-gray-800">Can Receive From:</span>
                      </div>
                      <p className="text-gray-700 ml-7">
                        {Array.isArray(group.canReceiveFrom) ? group.canReceiveFrom.join(', ') : group.canReceiveFrom}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg shadow-xl p-8">
            <h2 className="text-3xl font-bold mb-6">Universal Donor & Receiver</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-2xl font-bold mb-4">O- (Universal Donor)</h3>
                <p className="text-red-100 mb-4">
                  People with O- blood type are called universal donors because their blood can be given to people of any blood type.
                </p>
                <p className="text-red-100">
                  This makes O- blood extremely valuable in emergency situations when there's no time to determine a patient's blood type.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-2xl font-bold mb-4">AB+ (Universal Receiver)</h3>
                <p className="text-red-100 mb-4">
                  People with AB+ blood type are called universal receivers because they can receive blood from any blood type.
                </p>
                <p className="text-red-100">
                  However, AB+ blood can only be given to other AB+ individuals, making AB+ donors valuable for specific patients.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-xl p-8 mt-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Eligibility Requirements</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold text-red-600 mb-4">Basic Requirements</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-red-600 mr-2">•</span>
                    <span>Age: 18-65 years old</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 mr-2">•</span>
                    <span>Weight: At least 50 kg (110 lbs)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 mr-2">•</span>
                    <span>Good general health</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 mr-2">•</span>
                    <span>Normal blood pressure and hemoglobin levels</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-red-600 mb-4">Donation Frequency</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-red-600 mr-2">•</span>
                    <span>Whole blood: Every 3 months</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 mr-2">•</span>
                    <span>Platelets: Every 2 weeks</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 mr-2">•</span>
                    <span>Plasma: Every 4 weeks</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 mr-2">•</span>
                    <span>Must wait 24 hours between attempts</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
