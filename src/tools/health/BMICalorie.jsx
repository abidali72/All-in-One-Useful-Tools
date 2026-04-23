/* =========================================
   BMI & Calorie Calculator
   Features: BMI calculation with category,
   TDEE/daily calorie needs, visual scale
   ========================================= */
import { useState, useMemo } from 'react';
import { Heart, Activity } from 'lucide-react';

export default function BMICalorie() {
  const [unit, setUnit] = useState('metric');
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(170);
  const [age, setAge] = useState(25);
  const [gender, setGender] = useState('male');
  const [activity, setActivity] = useState(1.55);

  const bmi = useMemo(() => {
    const h = unit === 'metric' ? height / 100 : height * 0.0254;
    const w = unit === 'metric' ? weight : weight * 0.453592;
    if (h <= 0) return 0;
    return w / (h * h);
  }, [weight, height, unit]);

  const bmiCategory = useMemo(() => {
    if (bmi < 18.5) return { label: 'Underweight', color: '#3b82f6', advice: 'Consider increasing caloric intake with nutritious foods.' };
    if (bmi < 25) return { label: 'Normal', color: '#10b981', advice: 'Great! Maintain your current healthy lifestyle.' };
    if (bmi < 30) return { label: 'Overweight', color: '#f59e0b', advice: 'Consider moderate exercise and balanced diet.' };
    return { label: 'Obese', color: '#ef4444', advice: 'Consult a healthcare provider for a personalized plan.' };
  }, [bmi]);

  const calories = useMemo(() => {
    const w = unit === 'metric' ? weight : weight * 0.453592;
    const h = unit === 'metric' ? height : height * 2.54;
    let bmr;
    if (gender === 'male') {
      bmr = 10 * w + 6.25 * h - 5 * age + 5;
    } else {
      bmr = 10 * w + 6.25 * h - 5 * age - 161;
    }
    return {
      bmr: Math.round(bmr),
      tdee: Math.round(bmr * activity),
      lose: Math.round(bmr * activity - 500),
      gain: Math.round(bmr * activity + 500),
    };
  }, [weight, height, age, gender, activity, unit]);

  const bmiPos = Math.min(Math.max(((bmi - 10) / 35) * 100, 0), 100);

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>BMI & Calorie Calculator</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Calculate your BMI and daily calorie needs</p>

      {/* Inputs */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
          {['metric', 'imperial'].map(u => (
            <button key={u} className={`btn ${unit === u ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setUnit(u)} style={{ fontSize: '0.8rem', textTransform: 'capitalize' }}>{u}</button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem' }}>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Weight ({unit === 'metric' ? 'kg' : 'lbs'})</label>
            <input className="input-field" type="number" value={weight} onChange={e => setWeight(Number(e.target.value))} />
          </div>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Height ({unit === 'metric' ? 'cm' : 'in'})</label>
            <input className="input-field" type="number" value={height} onChange={e => setHeight(Number(e.target.value))} />
          </div>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Age</label>
            <input className="input-field" type="number" value={age} onChange={e => setAge(Number(e.target.value))} />
          </div>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Gender</label>
            <select className="input-field" value={gender} onChange={e => setGender(e.target.value)}>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Activity Level</label>
            <select className="input-field" value={activity} onChange={e => setActivity(Number(e.target.value))}>
              <option value={1.2}>Sedentary</option>
              <option value={1.375}>Lightly Active</option>
              <option value={1.55}>Moderately Active</option>
              <option value={1.725}>Very Active</option>
              <option value={1.9}>Extra Active</option>
            </select>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
        {/* BMI Result */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1.25rem' }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Heart size={16} color={bmiCategory.color} /> Your BMI
          </h3>

          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <div style={{ fontSize: '3rem', fontWeight: 800, color: bmiCategory.color }}>{bmi.toFixed(1)}</div>
            <div style={{
              display: 'inline-block', padding: '0.25rem 0.75rem', borderRadius: 20,
              background: bmiCategory.color + '20', color: bmiCategory.color,
              fontSize: '0.8rem', fontWeight: 600,
            }}>{bmiCategory.label}</div>
          </div>

          {/* BMI Scale */}
          <div style={{ marginBottom: '0.75rem' }}>
            <div style={{ height: 12, borderRadius: 6, background: 'linear-gradient(90deg, #3b82f6, #10b981 30%, #10b981 50%, #f59e0b 70%, #ef4444)', position: 'relative' }}>
              <div style={{
                position: 'absolute', left: `${bmiPos}%`, top: -4,
                width: 4, height: 20, borderRadius: 2, background: 'white',
                boxShadow: '0 0 6px rgba(0,0,0,0.3)', transform: 'translateX(-50%)',
              }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: 4 }}>
              <span>Underweight</span><span>Normal</span><span>Overweight</span><span>Obese</span>
            </div>
          </div>

          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', background: 'var(--bg-secondary)', padding: '0.625rem', borderRadius: 8 }}>
            {bmiCategory.advice}
          </p>
        </div>

        {/* Calorie Result */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1.25rem' }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={16} color="#f59e0b" /> Daily Calories
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {[
              { label: 'Basal Metabolic Rate', value: calories.bmr, unit: 'cal/day', color: '#6366f1', desc: 'Calories burned at rest' },
              { label: 'Maintenance (TDEE)', value: calories.tdee, unit: 'cal/day', color: '#10b981', desc: 'To maintain current weight' },
              { label: 'Weight Loss', value: calories.lose, unit: 'cal/day', color: '#3b82f6', desc: 'Deficit of 500 cal/day' },
              { label: 'Weight Gain', value: calories.gain, unit: 'cal/day', color: '#f59e0b', desc: 'Surplus of 500 cal/day' },
            ].map(item => (
              <div key={item.label} style={{
                background: 'var(--bg-secondary)', borderRadius: 10, padding: '0.75rem',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>{item.label}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.desc}</div>
                </div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: item.color }}>
                  {item.value.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
