import { useState } from 'react'

/** Hook form sederhana dengan validasi required */
export default function useForm(initial, rules = {}) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const validate = () => {
    const er = {}
    Object.entries(rules).forEach(([k, msg]) => {
      const v = values[k]
      if (v === undefined || v === null || String(v).trim() === '') er[k] = msg
    })
    setErrors(er)
    return Object.keys(er).length === 0
  }

  const reset = () => {
    setValues(initial)
    setErrors({})
  }

  return { values, errors, onChange, validate, reset, setValues }
}
