import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import CheckIcon from '@mui/icons-material/Check';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useSnackBar } from '../context/SnackBarContext';
import { useTodods } from '../context/TodosContext';
export default function Todo({ todo , showDialogDelete , showDialogUpdate }) {
    const { dispatch } = useTodods();
    const { showHideSnackBar } = useSnackBar();
    
    function handleClickedChecked() {
        dispatch({ type: "toggled", payload: { id: todo.id, completed: !todo.completed } });
        if(!todo.completed) {
            showHideSnackBar("تم إضافتها إلى المنجزة");
        }
        else {
            showHideSnackBar("تم إضافتها إلى الغير منجزة");
        }
    }

    function handleShowDeleteClicked () {
        showDialogDelete(todo);
    }

    function handleShowUpdateClicked() {
        showDialogUpdate(todo);
    }
    return (
        <>
            <Card className='todocard' sx={{
                width: '100%',
                minWidth: 0,
                backgroundColor: '#fff',
                border: '1px solid #673ab7',
                marginBottom: '10px',
                borderRadius: 2,
                overflow: 'hidden',
            }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2 } }}>
                    <Grid container spacing={2} alignItems="center">
                        <Grid size={{ xs: 12, sm: 8 }}>
                            <Typography variant='h6' gutterBottom sx={{ color: 'text.dark', fontWeight: 'bold', textAlign: 'right', wordBreak: 'break-word' }}>
                                {todo.title}
                            </Typography>
                            <Typography component="p" sx={{ color: 'text.secondary', textAlign: 'right', wordBreak: 'break-word', fontSize: { xs: '0.9rem', sm: '1rem' } }}>
                                {todo.details}
                            </Typography>
                        </Grid>

                        {/* Start Action Buttons */}
                        <Grid size={{ xs: 12, sm: 4 }} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1, mt: { xs: 1, sm: 0 } }}>
                            <IconButton className='iconbtn' sx={{ color: todo.completed ? '#8bc34a' : '#ccc', border: '3px solid ' + (todo.completed ? '#8bc34a' : '#ccc'), flex: 1, minWidth: 0 }} onClick={() => handleClickedChecked()}>
                                <CheckIcon checked={todo.completed} />
                            </IconButton>
                            <IconButton className='iconbtn' sx={{ color: '#f44336', border: '3px solid #f44336', flex: 1, minWidth: 0 }} onClick={handleShowDeleteClicked}>
                                <DeleteIcon />
                            </IconButton>
                            <IconButton className='iconbtn' sx={{ color: '#2196f3', border: '3px solid #2196f3', flex: 1, minWidth: 0 }} onClick={handleShowUpdateClicked}>
                                <EditIcon />
                            </IconButton>
                        </Grid>
                        {/* End Action Buttons */}

                    </Grid>
                </CardContent>
            </Card>
        </>
    );
}