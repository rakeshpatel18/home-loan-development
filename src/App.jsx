import React, { useState } from 'react'
import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';
import './style.css'
import { PieChart } from 'react-minimal-pie-chart';

const App = () => {

  let [loanAmount, setLoanAmount] = useState(100000)
  let [tenure, setTenure] = useState(1)
  let [rate, setRate] = useState(0.5)
  let [emi, setEmi] = useState(0)
  let [total, setTotal] = useState(0)
  let [intAmount, setIntAmount] = useState(0)

  let [p, setP] = useState(0)
  let [i, setI] = useState(0)

  let handleAmount = (e) => {
    setLoanAmount(100000 * e[1])
    EMI();
  }

  let handleTenure = (e) => {
    setTenure(e[1]);
    EMI();
  }

  let handleRate = (e) => {
    if (e[1] / 6.66 < 0.5) {
      setRate(0.5);
    } else {
      setRate(e[1] / 6.66);
    }
    EMI();
  }

  let EMI = () => {
    let r = (rate / 100) / 12;
    let n = tenure * 12;

    let x = Math.pow(1 + r, n);
    let y = loanAmount * r * x;
    let z = x - 1;

    let emi = y / z;

    let t = emi * n;
    let i = (emi * n) - loanAmount;

    setEmi(emi)
    setTotal(t);
    setIntAmount(i)

    setP(loanAmount * 100 / t)
    setI(i * 100 / t)
  }

  return (
    <>
      <div className="container-fluid bg-info">
        <div className="row">
          <div className="col-sm-12">
            <h3 className='text-center p-4'>HOME LOAN EMI CALCULATOR</h3>
          </div>
        </div>
      </div>

      <div className="container my-5">
        <div className="row">

          {/* LEFT SIDE */}
          <div className="col-md-6 col-12">
            <div className='info'>
              <div>Loan Amount</div>
              <div className='border p-2 border-dark' style={{ width: "130px" }}>
                {loanAmount.toLocaleString('en-IN')}
              </div>
            </div>

            <RangeSlider
              className="single-thumb"
              defaultValue={[0, 1]}
              min={1}
              max={1000}
              thumbsDisabled={[true, false]}
              rangeSlideDisabled={true}
              onInput={(e) => handleAmount(e)}
            />

            <div className='info text-muted'>
              <div>1 lac</div>
              <div>10 cr</div>
            </div>

            <div className='info'>
              <div>Tenure</div>
              <div className='border p-2 border-dark' style={{ width: "130px" }}>
                {tenure}
              </div>
            </div>

            <RangeSlider
              className="single-thumb"
              defaultValue={[0, 1]}
              min={1}
              max={30}
              thumbsDisabled={[true, false]}
              rangeSlideDisabled={true}
              onInput={(e) => handleTenure(e)}
            />

            <div className='info text-muted'>
              <div>1 Year</div>
              <div>30 Year</div>
            </div>

            <div className='info'>
              <div>Interest Rate (% PA)</div>
              <div className='border p-2 border-dark' style={{ width: "130px" }}>
                {rate.toFixed(1)}
              </div>
            </div>

            <RangeSlider
              className="single-thumb"
              defaultValue={[0, 1]}
              min={1}
              max={100}
              thumbsDisabled={[true, false]}
              rangeSlideDisabled={true}
              onInput={(e) => handleRate(e)}
            />

            <div className='info text-muted'>
              <div>0.5%</div>
              <div>15%</div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="col-md-6 col-12">
            <div className="row">

              {/* TEXT */}
              <div className="col-md-4 col-12">
                <small>Monthly Home Loan EMI</small>
                <h3>{Math.round(emi).toLocaleString('en-IN')}</h3>

                <small>Principle Amount</small>
                <h3>{loanAmount.toLocaleString('en-IN')}</h3>

                <small>Interest Amount</small>
                <h3>{Math.round(intAmount).toLocaleString('en-IN')}</h3>

                <small>Total Amount Payble</small>
                <h3>{Math.round(total).toLocaleString('en-IN')}</h3>
              </div>

              {/* PIE CHART (NOW COMES BELOW IN MOBILE) */}
              <div className="col-md-8 col-12 text-center mt-4 mt-md-0">
                <PieChart
                  data={[
                    { title: 'Interest', value: i, color: '#27aee3ff' },
                    { title: 'Principal', value: p, color: '#673ad8ff' },
                  ]}
                />
              </div>

            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default App
