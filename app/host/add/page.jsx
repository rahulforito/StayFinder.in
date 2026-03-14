'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

export default function AddPropertyPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    type: '', title: '', description: '', location: '', price: '',
    bedrooms: '1', beds: '1', bathrooms: '1', guests: '2',
    amenities: [],
  });

  const types = ['House', 'Apartment', 'Villa', 'Cabin', 'Treehouse', 'Chalet', 'Bungalow', 'Castle', 'Farmhouse', 'Other'];
  const amenityOptions = ['Wifi', 'Pool', 'Kitchen', 'Free parking', 'Air conditioning', 'Hot tub', 'Fireplace', 'TV', 'Washer', 'Dryer', 'Gym', 'Beach access', 'Ocean view', 'Mountain view', 'Garden', 'Balcony', 'BBQ', 'Sauna'];

  const totalSteps = 5;

  const handlePublish = () => {
    alert('Property published successfully! (Demo)');
    router.push('/host');
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.progressBar}>
          {Array.from({length: totalSteps}, (_, i) => (
            <div key={i} className={`${styles.progressStep} ${i + 1 <= step ? styles.progressActive : ''}`} />
          ))}
        </div>

        <div className={styles.card}>
          {step === 1 && (
            <div className={styles.stepContent}>
              <h1>What type of place will guests have?</h1>
              <p className={styles.stepDesc}>Choose the option that best describes your property.</p>
              <div className={styles.typeGrid}>
                {types.map(type => (
                  <button key={type} className={`${styles.typeBtn} ${form.type === type ? styles.typeBtnActive : ''}`} onClick={() => setForm({...form, type})}>
                    {type}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className={styles.stepContent}>
              <h1>Where is your place located?</h1>
              <p className={styles.stepDesc}>Your address is only shared with guests after they book.</p>
              <div className={styles.formFields}>
                <div className={styles.field}>
                  <label>Location</label>
                  <input type="text" className={styles.input} placeholder="City, State, Country" value={form.location} onChange={(e) => setForm({...form, location: e.target.value})} />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className={styles.stepContent}>
              <h1>Share some basics about your place</h1>
              <div className={styles.formFields}>
                <div className={styles.field}>
                  <label>Title</label>
                  <input type="text" className={styles.input} placeholder="Beautiful beachfront villa..." value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} />
                </div>
                <div className={styles.field}>
                  <label>Description</label>
                  <textarea className={styles.textarea} rows={4} placeholder="Tell guests about your place..." value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} />
                </div>
                <div className={styles.counterGrid}>
                  {[{label:'Guests',key:'guests'},{label:'Bedrooms',key:'bedrooms'},{label:'Beds',key:'beds'},{label:'Bathrooms',key:'bathrooms'}].map(({label, key}) => (
                    <div key={key} className={styles.counter}>
                      <span>{label}</span>
                      <div className={styles.counterControls}>
                        <button onClick={() => setForm({...form, [key]: Math.max(1, Number(form[key]) - 1).toString()})}>−</button>
                        <span>{form[key]}</span>
                        <button onClick={() => setForm({...form, [key]: (Number(form[key]) + 1).toString()})}>+</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className={styles.stepContent}>
              <h1>What amenities do you offer?</h1>
              <div className={styles.amenityGrid}>
                {amenityOptions.map(amenity => (
                  <button key={amenity} className={`${styles.amenityBtn} ${form.amenities.includes(amenity) ? styles.amenityBtnActive : ''}`} onClick={() => {
                    const next = form.amenities.includes(amenity) ? form.amenities.filter(a => a !== amenity) : [...form.amenities, amenity];
                    setForm({...form, amenities: next});
                  }}>
                    {amenity}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className={styles.stepContent}>
              <h1>Now, set your price</h1>
              <p className={styles.stepDesc}>You can change it anytime.</p>
              <div className={styles.priceInput}>
                <span className={styles.priceCurrency}>$</span>
                <input type="number" className={styles.priceField} placeholder="100" value={form.price} onChange={(e) => setForm({...form, price: e.target.value})} />
                <span className={styles.priceNight}>/ night</span>
              </div>
            </div>
          )}

          <div className={styles.navigation}>
            {step > 1 && <button className="btn btn-secondary btn-lg" onClick={() => setStep(step - 1)}>Back</button>}
            <div style={{flex:1}} />
            {step < totalSteps ? (
              <button className="btn btn-primary btn-lg" onClick={() => setStep(step + 1)}>Next</button>
            ) : (
              <button className="btn btn-primary btn-lg" onClick={handlePublish}>Publish Listing</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
