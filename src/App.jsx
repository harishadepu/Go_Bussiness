import React, { useEffect, useState } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'
import Login from './components/Login.jsx'
import Dashboard from './components/Dashboard.jsx'
import Navbar from './components/Navbar.jsx'
import NotFoundPage from './components/NotFoundPage.jsx'
import ReferralDetails from './components/ReferralDetails.jsx'

const App = () => {
  const token = sessionStorage.getItem('token')
  const navigate = useNavigate()

  const [metrics, setMetrics] = useState([])
  const [referrals, setReferrals] = useState([])
  const [serviceSummary, setServiceSummary] = useState(null)
  const [referralInfo, setReferralInfo] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!token) {
      navigate('/login')
    }
  }, [token, navigate])

  useEffect(() => {
    if (!token) return

    const fetchReferrals = async () => {
      try {
        setLoading(true)
        setError(null)

        const res = await fetch(
          'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals',
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          }
        )

        if (!res.ok) {
          throw new Error(`Failed to load referrals: ${res.status}`)
        }

        const apiData = await res.json()
        const data = apiData.data || {}

        setMetrics(data.metrics || [])
        setReferrals(data.referrals || [])
        setServiceSummary(data.serviceSummary || null)
        setReferralInfo(data.referral || null)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    fetchReferrals()
  }, [token])

  return (
    <div className='bg-gray-100 px-4 md:px-8 lg:px-12'>
      {token && <Navbar />}
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route
          path='/'
          element={
            <Dashboard
              metrics={metrics}
              referrals={referrals}
              serviceSummary={serviceSummary}
              referralInfo={referralInfo}
              loading={loading}
              error={error}
            />
          }
        />
        <Route
          path='/referral/:id'
          element={<ReferralDetails referrals={referrals} loading={loading} />}
        />
        <Route path='*' element={<NotFoundPage />} />
      </Routes>
    </div>
  )
}

export default App