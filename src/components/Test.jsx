import { useState, useRef } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Test = ({ value, onChange }) => {
  const [showPass, setShowPass] = useState(false);
  const passRef = useRef(null);

  const togglePassword = () => {
    // change type based on current state
    passRef.current.type = showPass ? "password" : "text";
    // toggle state
    setShowPass(!showPass);
  };

  return (
    <div className="relative w-full">
      <input
        ref={passRef}
        type="password"
        value={value}
        onChange={onChange}
        placeholder="Enter password"
        className="w-full px-3 py-2 border rounded focus:outline-none"
      />

      <div
        onClick={togglePassword}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 cursor-pointer"
      >
        {showPass ? <FaEyeSlash /> : <FaEye />}
      </div>
    </div>
  );
};

export default Test;
