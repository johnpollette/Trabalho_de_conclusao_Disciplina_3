import ServicoDePagamento from '../src/servicoDePagamento.js';
import assert from 'node:assert';

describe('Validando cenarios da classe ServicoDePagamento', ( )=> {
    it('Validar que pagamentos abaixo de 100 sejam classificados como padrao', function(){
        //Arrange
        const servicoDePagamento = new ServicoDePagamento();


        //Act
        servicoDePagamento.realizarPagamento('12345678910', 'Google', 99.00);
        const pagtos = servicoDePagamento.consultarUltimoPagamento();
        const ConsUltimoPagto = pagtos.at(-1);


        //Assert
        assert.equal(ConsUltimoPagto.codigoDeBarra, '12345678910');
        assert.equal(ConsUltimoPagto.nomeEmpresa, 'Google');
        assert.equal(ConsUltimoPagto.valorPagamento, 99.00);
        assert.equal(ConsUltimoPagto.categoria, 'padrao');

    });
     it('Validar que pagamentos igual a 100 sejam classificados como padrao', function(){
        //Arrange
        const servicoDePagamento = new ServicoDePagamento();


        //Act
        servicoDePagamento.realizarPagamento('10987654321', 'Google', 100.00);
        const pagtos = servicoDePagamento.consultarUltimoPagamento();
        const ConsUltimoPagto = pagtos.at(-1);


        //Assert
        assert.equal(ConsUltimoPagto.codigoDeBarra, '10987654321');
        assert.equal(ConsUltimoPagto.nomeEmpresa, 'Google');
        assert.equal(ConsUltimoPagto.valorPagamento, 100.00);
        assert.equal(ConsUltimoPagto.categoria, 'padrao');

    });

    it('Validar que pagamentos acima de 100 sejam classificados como cara', function(){
        //Arrange
        const servicoDePagamento = new ServicoDePagamento();


        //Act
        servicoDePagamento.realizarPagamento('10987654321', 'Google', 101.00);
        const pagtos = servicoDePagamento.consultarUltimoPagamento();
        const ConsUltimoPagto = pagtos.at(-1);


        //Assert
        assert.equal(ConsUltimoPagto.codigoDeBarra, '10987654321');
        assert.equal(ConsUltimoPagto.nomeEmpresa, 'Google');
        assert.equal(ConsUltimoPagto.valorPagamento, 101.00);
        assert.equal(ConsUltimoPagto.categoria, 'cara')
    });
});