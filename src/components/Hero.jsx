import { motion } from "framer-motion"
import { useState } from "react"
import emailjs from "@emailjs/browser"

const Hero = () => {

  const [showForm, setShowForm] = useState(false)

  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    mobile: "",
  })

  const [errors, setErrors] = useState({})

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  // VALIDATION
  const validate = () => {

    let newErrors = {}

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First Name is required"
    }

    if (!formData.middleName.trim()) {
      newErrors.middleName = "Middle Name is required"
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last Name is required"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    }
    else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Invalid Email"
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile Number is required"
    }
    else if (!/^[0-9]{10}$/.test(formData.mobile)) {
      newErrors.mobile = "Mobile number must be 10 digits"
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  // FORM SUBMIT
  const handleSubmit = (e) => {

    e.preventDefault()

    if (validate()) {

      const templateParams = {
  first_name: formData.firstName,
  middle_name: formData.middleName,
  last_name: formData.lastName,
  email: formData.email,
  mobile: formData.mobile,
}

      emailjs.send(
        "service_qv2u34b",
        "template_nmblc8h",
        templateParams,
        "sSNSQXLzvliCrhb3o"
      )

      .then(() => {

        alert("Form Submitted Successfully!")

        setFormData({
          firstName: "",
          middleName: "",
          lastName: "",
          email: "",
          mobile: "",
        })

        setShowForm(false)
      })

      .catch((error) => {
        console.log(error)
        alert("Failed To Send Email")
      })
    }
  }

  return (
    <section
      id="hero"
      className="min-h-screen bg-gradient-to-r from-green-50 via-white to-green-100 flex items-center px-6 md:px-16"
    >

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >

          {/* Badge */}
          <div className="inline-block bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-medium mb-4">
            🇮🇳 Built for Indian Farmers & Buyers
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            India’s Digital{" "}
            <span className="text-green-700">
              Agriculture Marketplace
            </span>
          </h1>

          {/* Paragraph */}
          <p className="mt-6 text-lg text-gray-600">
            Connect farmers and business buyers directly across India.
            No middlemen. Better prices. Transparent trade.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex gap-4 flex-wrap">

            <button
              onClick={() => setShowForm(true)}
              className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-xl shadow-md transition"
            >
              🚀 Join Waitlist
            </button>

            <button className="border border-green-700 text-green-700 px-6 py-3 rounded-xl hover:bg-green-50 transition">
              ▶ Watch Demo
            </button>

          </div>

        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >

          <img
            src="https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=1200&q=80"
            alt="Farmer"
            className="rounded-2xl shadow-2xl w-full h-[420px] object-cover"
          />

        </motion.div>

      </div>

      {/* FORM MODAL */}
      {
        showForm && (

          <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 px-4">

            <div className="bg-white w-full max-w-2xl rounded-3xl p-8 relative shadow-2xl">

 {/* CLOSE BUTTON */}
<button
  onClick={() => {

    setShowForm(false)

    setFormData({
      firstName: "",
      middleName: "",
      lastName: "",
      email: "",
      mobile: "",
    })

    setErrors({})
  }}
  className="absolute top-4 right-5 w-10 h-10 rounded-full bg-gray-100 hover:bg-red-100 flex items-center justify-center text-2xl font-bold text-gray-700 hover:text-red-600 transition"
>
  &times;
</button>

              {/* FORM HEADING */}
              <h2 className="text-3xl font-bold text-center text-green-700 mb-8">
                Join MandiPrime Waitlist
              </h2>

              <form
                onSubmit={handleSubmit}
                className="grid md:grid-cols-2 gap-5"
              >

                {/* FIRST NAME */}
                <div>
                  <label className="block font-semibold mb-2">
                    First Name
                  </label>

                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Enter First Name"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-green-700"
                  />

                  {
                    errors.firstName && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.firstName}
                      </p>
                    )
                  }
                </div>

                {/* MIDDLE NAME */}
                <div>
                  <label className="block font-semibold mb-2">
                    Middle Name
                  </label>

                  <input
                    type="text"
                    name="middleName"
                    value={formData.middleName}
                    onChange={handleChange}
                    placeholder="Enter Middle Name"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-green-700"
                  />

                  {
                    errors.middleName && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.middleName}
                      </p>
                    )
                  }
                </div>

                {/* LAST NAME */}
                <div>
                  <label className="block font-semibold mb-2">
                    Last Name
                  </label>

                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Enter Last Name"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-green-700"
                  />

                  {
                    errors.lastName && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.lastName}
                      </p>
                    )
                  }
                </div>

                {/* EMAIL */}
                <div>
                  <label className="block font-semibold mb-2">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter Email"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-green-700"
                  />

                  {
                    errors.email && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.email}
                      </p>
                    )
                  }
                </div>

                {/* MOBILE */}
                <div className="md:col-span-2">
                  <label className="block font-semibold mb-2">
                    Mobile Number
                  </label>

                  <input
                    type="text"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="Enter Mobile Number"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-green-700"
                  />

                  {
                    errors.mobile && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.mobile}
                      </p>
                    )
                  }
                </div>

                {/* SUBMIT BUTTON */}
                <div className="md:col-span-2 mt-4">

                  <button
                    type="submit"
                    className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl text-lg font-semibold transition"
                  >
                    Submit Form
                  </button>

                </div>

              </form>

            </div>

          </div>
        )
      }

    </section>
  )
}

export default Hero