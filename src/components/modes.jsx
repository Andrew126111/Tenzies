import '../App.css'
export default function Modes(props){
    return (
        <label>
            <select onChange={props.handleChange} className='modeDrop'>
                <option value="Classic">Classic</option>
                <option value="Even">Even</option>
                <option value="Odd">Odd</option>
                <option value="Target">Target</option>
            </select>
        </label>
    )
}