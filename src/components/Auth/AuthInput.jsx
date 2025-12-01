

const AuthInput = ({ icon: Icon, type, name, placeholder, value, onChange }) => (
  <div className="flex items-center border border-gray-300 rounded-lg px-3 focus-within:ring-2 focus-within:ring-blue-400 transition">
    {Icon && <Icon className="text-gray-400 mr-2" />}
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full py-2 text-gray-700 focus:outline-none bg-transparent"
      required
    />
  </div>
);

export default AuthInput;
